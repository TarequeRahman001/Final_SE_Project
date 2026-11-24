import bcrypt from "bcryptjs";
import User from "../models/User.js";
import RefreshToken from "../models/RefreshToken.js";
import ApiError from "../utils/ApiError.js";
import {
  clearRefreshCookie,
  hashToken,
  issueRefreshToken,
  readRefreshCookie,
  setRefreshCookie,
  signAccessToken,
  verifyRefreshToken,
} from "../utils/tokens.js";

// Two tabs can refresh at the same moment with the same cookie. A token that was
// replaced this recently is treated as a race rather than as a stolen token.
const ROTATION_GRACE_MS = 10_000;
const DUMMY_HASH = bcrypt.hashSync("unused", 12);

async function sendSession(res, user, status, message) {
  setRefreshCookie(res, await issueRefreshToken(user));
  res.status(status).json({ success: true, message, data: { user, accessToken: signAccessToken(user) } });
}

export async function register(req, res) {
  const user = await User.create(req.body);
  await sendSession(res, user, 201, "Account created.");
}

export async function login(req, res) {
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user) {
    // Spend the same time as a real check, so response time does not reveal which emails exist.
    await bcrypt.compare(req.body.password, DUMMY_HASH);
    throw new ApiError(401, "Incorrect email or password.");
  }
  if (!(await user.comparePassword(req.body.password))) throw new ApiError(401, "Incorrect email or password.");
  if (!user.isActive) throw new ApiError(403, "This account has been deactivated.");
  await sendSession(res, user, 200, "Welcome back.");
}

/** Exchanges the refresh cookie for a new access token and a new refresh cookie. */
export async function refresh(req, res) {
  const fail = (message) => {
    clearRefreshCookie(res);
    throw new ApiError(401, message);
  };

  const token = readRefreshCookie(req);
  if (!token) throw new ApiError(401, "You are not logged in.");

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    return fail("Your session has expired. Please log in again.");
  }

  const tokenHash = hashToken(token);
  // Marking the token as used is atomic, so it can only be exchanged once.
  const fresh = await RefreshToken.findOneAndUpdate(
    { tokenHash, rotatedAt: null, revokedAt: null },
    { rotatedAt: new Date() },
  );
  if (!fresh) {
    const used = await RefreshToken.findOne({ tokenHash });
    const isRace = used && !used.revokedAt && Date.now() - used.rotatedAt?.getTime() < ROTATION_GRACE_MS;
    if (!isRace) {
      // A replaced token came back: assume it was stolen and end every session of this user.
      if (used && !used.revokedAt) await endAllSessions(payload.sub);
      return fail("Your session is no longer valid. Please log in again.");
    }
  }

  const user = await User.findById(payload.sub);
  if (!user || !user.isActive || user.tokenVersion !== payload.ver) {
    return fail("Your session is no longer valid. Please log in again.");
  }
  await sendSession(res, user, 200, "Session refreshed.");
}

async function endAllSessions(userId) {
  await User.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
  await RefreshToken.updateMany({ user: userId, revokedAt: null }, { revokedAt: new Date() });
}

export async function logout(req, res) {
  const token = readRefreshCookie(req);
  if (token) await RefreshToken.updateOne({ tokenHash: hashToken(token) }, { revokedAt: new Date() });
  clearRefreshCookie(res);
  res.json({ success: true, message: "Logged out." });
}

export const getMe = (req, res) => res.json({ success: true, data: { user: req.user } });

export async function updateMe(req, res) {
  req.user.set(req.body);
  await req.user.save();
  res.json({ success: true, message: "Profile updated.", data: { user: req.user } });
}

/** Changing the password signs out every other device. */
export async function changePassword(req, res) {
  const user = await User.findById(req.user.id).select("+password");
  if (!(await user.comparePassword(req.body.currentPassword))) {
    throw new ApiError(400, "Please check the highlighted fields.", [
      { field: "currentPassword", message: "This is not your current password." },
    ]);
  }
  user.password = req.body.newPassword;
  user.tokenVersion += 1;
  await user.save();
  await RefreshToken.updateMany({ user: user._id, revokedAt: null }, { revokedAt: new Date() });
  await sendSession(res, user, 200, "Password changed.");
}

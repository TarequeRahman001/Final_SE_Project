export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const passwordProblem = (value) => {
  if (value.length < 8) return "Use at least 8 characters.";
  if (!/[a-z]/i.test(value) || !/\d/.test(value)) return "Use at least one letter and one number.";
  return undefined;
};

/** Drops fields without a message. */
export const clean = (errors) => Object.fromEntries(Object.entries(errors).filter(([, message]) => message));

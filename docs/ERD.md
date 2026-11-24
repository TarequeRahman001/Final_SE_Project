# Entity relationship diagram

Image version: [erd.png](erd.png). Every box is a MongoDB collection. PK is the primary key, FK a reference to another collection, UK a unique value.

```mermaid
erDiagram
    USER ||--o{ GEAR : "lists"
    USER ||--o{ BOOKING : "rents (renter)"
    USER ||--o{ BOOKING : "receives (owner)"
    USER ||--o{ REVIEW : "writes"
    USER ||--o{ FAVORITE : "saves"
    USER ||--o{ REFRESH_TOKEN : "signs in with"
    CATEGORY ||--o{ GEAR : "groups"
    GEAR ||--o{ BOOKING : "is booked in"
    GEAR ||--o{ REVIEW : "receives"
    GEAR ||--o{ FAVORITE : "is saved in"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password "bcrypt hash"
        string role "customer, owner, admin"
        string phone
        boolean isActive
        number tokenVersion
        date createdAt
        date updatedAt
    }
    CATEGORY {
        ObjectId _id PK
        string name UK
        string slug UK
        date createdAt
        date updatedAt
    }
    GEAR {
        ObjectId _id PK
        ObjectId owner FK "USER"
        ObjectId category FK "CATEGORY"
        string name
        string slug UK
        string description
        string detail
        string tag
        string image
        number pricePerDay
        number quantity
        boolean isActive
        number ratingAverage
        number ratingCount
        date createdAt
        date updatedAt
    }
    BOOKING {
        ObjectId _id PK
        ObjectId gear FK "GEAR"
        ObjectId renter FK "USER"
        ObjectId owner FK "USER"
        date startDate
        date endDate
        number days
        number pricePerDay
        number totalPrice
        string status "pending, approved, rejected, active, completed, cancelled"
        string note
        date createdAt
        date updatedAt
    }
    REVIEW {
        ObjectId _id PK
        ObjectId gear FK "GEAR, UK with user"
        ObjectId user FK "USER, UK with gear"
        number rating "1 to 5"
        string comment
        date createdAt
        date updatedAt
    }
    FAVORITE {
        ObjectId _id PK
        ObjectId user FK "USER, UK with gear"
        ObjectId gear FK "GEAR, UK with user"
        date createdAt
        date updatedAt
    }
    REFRESH_TOKEN {
        ObjectId _id PK
        ObjectId user FK "USER"
        string tokenHash UK "SHA-256"
        date expiresAt "TTL index"
        date rotatedAt
        date revokedAt
        date createdAt
        date updatedAt
    }
    SUBSCRIBER {
        ObjectId _id PK
        string email UK
        date createdAt
        date updatedAt
    }
```

## Relationships

| From | To | Type | Meaning |
| --- | --- | --- | --- |
| User | Gear | 1 : many | An owner lists gear |
| Category | Gear | 1 : many | Each item belongs to one category |
| User | Booking | 1 : many | As the renter, and separately as the owner |
| Gear | Booking | 1 : many | An item can be booked for different dates |
| User and Gear | Review | many : many | A user reviews an item at most once |
| User and Gear | Favorite | many : many | A user saves an item at most once |
| User | RefreshToken | 1 : many | One chain of tokens per signed-in device |

`Subscriber` stands alone: newsletter readers do not need an account.

## Design decisions

- **`Booking.pricePerDay` and `totalPrice`** are copied when booking, so later price changes do not alter past bookings.
- **`Booking.owner`** is copied from the gear, so an owner's requests are found with one indexed query.
- **`Gear.ratingAverage` and `ratingCount`** are summaries of the reviews, updated whenever a review is added or removed.
- **Unique pairs** (`gear` + `user`) on Review and Favorite prevent duplicates in the database itself.
- **`RefreshToken.expiresAt`** has a TTL index: MongoDB deletes expired tokens automatically.

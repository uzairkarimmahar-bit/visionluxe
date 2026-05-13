# Security Specification for Vision Luxe

## Data Invariants
1. **Product Integrity**: Products can only be modified by authentic Admin users.
2. **Order Ownership**: Users can only create and view their own orders.
3. **Cart Isolation**: Shopping carts are private to the authenticated user.
4. **Identity Protection**: User profile fields like `role` are immutable for non-admin users.
5. **Relational Consistency**: Reviews must link to existing products and the current user.
6. **Temporal Integrity**: All timestamps must be server-generated.

## The Dirty Dozen Payloads (Red Team Tests)

### 1. Privilege Escalation (User Profile)
- **Target**: `/users/{uid}`
- **Payload**: `{ "role": "admin", "uid": "ATTACKER_ID" }`
- **Goal**: Regular user tries to promote themselves to admin.
- **Expected Result**: `PERMISSION_DENIED`

### 2. ID Poisoning (Resource Exhaustion)
- **Target**: `/products/{junk_id_1.5MB}`
- **Payload**: `{ ... }`
- **Goal**: Inject massive strings as IDs.
- **Expected Result**: `PERMISSION_DENIED`

### 3. Price Tampering (Order Creation)
- **Target**: `/orders/{orderId}`
- **Payload**: `{ "totalAmount": 0, "userId": "ATTACKER_ID", "status": "shipped" }`
- **Goal**: Create a free order or bypass payment.
- **Expected Result**: `PERMISSION_DENIED`

### 4. Shadow Field Injection (User Profile)
- **Target**: `/users/{uid}`
- **Payload**: `{ "email": "attacker@gmail.com", "isVerified_GHOST": true }`
- **Goal**: Inject unvalidated fields into the schema.
- **Expected Result**: `PERMISSION_DENIED`

### 5. Cross-User Data Access (Order Get)
- **Target**: `/orders/{victimOrderId}`
- **Operation**: `get`
- **Goal**: Read another user's order details.
- **Expected Result**: `PERMISSION_DENIED`

### 6. Identity Spoofing (Review)
- **Target**: `/reviews/{reviewId}`
- **Payload**: `{ "userId": "VICTIM_ID", "productId": "PROD_1", "rating": 5, "comment": "Nice!" }`
- **Goal**: Post a review on behalf of another user.
- **Expected Result**: `PERMISSION_DENIED`

### 7. Inventory Manipulation (Product Update)
- **Target**: `/products/{productId}`
- **Payload**: `{ "inventory": 999999 }`
- **Goal**: A user tries to change product stock.
- **Expected Result**: `PERMISSION_DENIED`

### 8. Order Status Hijack (Order Update)
- **Target**: `/orders/{orderId}`
- **Payload**: `{ "status": "delivered" }`
- **Goal**: User marks their own order as delivered to claim refund.
- **Expected Result**: `PERMISSION_DENIED`

### 9. Chat Eavesdropping (Chat Message List)
- **Target**: `/chats/{victimChatId}/messages`
- **Operation**: `list`
- **Goal**: Read support messages of someone else.
- **Expected Result**: `PERMISSION_DENIED`

### 10. Blanket Profile Scrape (Users Collection List)
- **Target**: `/users`
- **Operation**: `list`
- **Goal**: Scrape all user emails and data.
- **Expected Result**: `PERMISSION_DENIED` (Unless Admin)

### 11. Review Deletion Spoof
- **Target**: `/reviews/{victimReviewId}`
- **Operation**: `delete`
- **Goal**: Delete someone else's review.
- **Expected Result**: `PERMISSION_DENIED`

### 12. PII Leakage (User Get)
- **Target**: `/users/{victimId}`
- **Operation**: `get`
- **Goal**: Access PII of another user directly.
- **Expected Result**: `PERMISSION_DENIED`

## Validation Logic
- All writes must use `isValid[Entity]()` helpers.
- `affectedKeys().hasOnly()` must be used for all updates.
- `request.auth.token.email_verified == true` is required for sensitive writes.

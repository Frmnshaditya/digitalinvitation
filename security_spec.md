# Security Specification — Vowsss Digital Testimonials

## 1. Data Invariants
1. **Collection Boundary**: Only `/testimonials/{testimonialId}` is accessible under specific constrained conditions; all other paths fall under the global default-deny catch-all (`allow read, write: if false`).
2. **Read Moderation Gate**: Unauthenticated public visitors can `get` and `list` ONLY documents where `resource.data.publicationStatus == 'APPROVED'`. `PENDING` and `REJECTED` documents are strictly unreadable from client SDKs.
3. **Create State Lock**: Every newly created testimonial MUST have `publicationStatus == 'PENDING'` and `emailStatus == 'VALID'`. Creating directly as `APPROVED` or `REJECTED` is forbidden.
4. **Immutable & Append-Only**: Public visitors can NEVER `update` or `delete` any testimonial document once created.
5. **Strict Schema & Size Guards**: Every document must contain the exact 7 allowed keys (`name`, `email`, `rating`, `message`, `emailStatus`, `publicationStatus`, `createdAt`), integer `rating` in `1..5`, bounded strings (`name` 2..80, `email` 5..160 matching email regex, `message` 10..600), and `createdAt == request.time`.
6. **Path Variable Hardening**: Single-document `get` and `create` validate `isValidId(testimonialId)` (`^[a-zA-Z0-9_-]+$`, size 1..128).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Direct Approval Bypass**: Create with `publicationStatus: "APPROVED"` -> `PERMISSION_DENIED`.
2. **Invalid Email Status**: Create with `emailStatus: "INVALID"` or `"UNVERIFIED"` -> `PERMISSION_DENIED`.
3. **Ghost / Shadow Field Injection**: Create with extra field `isAdminVerified: true` -> `PERMISSION_DENIED`.
4. **Missing Required Field**: Create omitting `email` or `createdAt` -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery**: Create with backdated/future timestamp instead of `request.time` -> `PERMISSION_DENIED`.
6. **Rating Out of Range (High/Low/Float)**: Create with `rating: 6`, `rating: 0`, or `rating: 4.5` -> `PERMISSION_DENIED`.
7. **Resource Exhaustion (1MB Message)**: Create with `message` length > 600 chars -> `PERMISSION_DENIED`.
8. **Empty or Oversized Name**: Create with `name: "A"` or > 80 chars -> `PERMISSION_DENIED`.
9. **Malformed Email Syntax**: Create with `email: "not-an-email"` -> `PERMISSION_DENIED`.
10. **ID Poisoning**: Create with 1.5KB or invalid character document ID -> `PERMISSION_DENIED`.
11. **Public Update / Moderation Tamper**: Update existing `PENDING` document to `APPROVED` or edit message -> `PERMISSION_DENIED`.
12. **Blanket List / Reading Pending Testimonials**: List `testimonials` without `where('publicationStatus', '==', 'APPROVED')`, or `get` a `PENDING` / `REJECTED` document -> `PERMISSION_DENIED`.

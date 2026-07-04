```mermaid
flowchart TD
    A[Request Comes In] --> B[Get Client IP]
    B --> C{Redis Key Exists?}

    C -- No --> D[Set Count = 1]
    D --> E[Set Expiry = 10s]

    C -- Yes --> F[Increment Count]
    E --> G{Count > Limit?}
    F --> G

    G -- Yes --> H[429 Too Many Requests]
    G -- No --> I[Process Request]
```
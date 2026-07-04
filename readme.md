Request comes in
        │
        ▼
Get client's IP
        │
        ▼
Does a Redis key for this IP exist?
        │
   ┌────┴────┐
   │         │
 No         Yes
   │         │
SET key      INCR key
count=1      count++
EXPIRE 10s
   │         │
   └────┬────┘
        ▼
Is count > Max_Allowed_Req?
        │
   ┌────┴─────┐
   │          │
  Yes        No
429 Too Many  next()
Requests
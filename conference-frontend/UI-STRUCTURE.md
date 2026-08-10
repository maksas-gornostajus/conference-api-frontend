# UI structure

```
                SessionsService
                (signal state, mock data)
                   ▲           │
   addSession(draft)           │ state()
                   │           ▼
                 AppComponent (container)
                   ▲           │
    (create) event │           │ [sessions] input
                   │           ▼
     SessionFormComponent    SessionListComponent
     (collects input)        (renders list, owns #emptyMessage template)
                               │ [session] + [emptyMessage] (TemplateRef) inputs
                               ▼
                             SessionCardComponent
                             (renders one session)
```

```
output:  Form → AppComponent → SessionsService → new state
input:  SessionsService → AppComponent → SessionList
```

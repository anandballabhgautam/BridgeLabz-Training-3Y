# Assignment 10 – JSON Server + AJAX / Fetch / Axios

Install once:  npm install -g json-server@0.17.4

| Question | Folder | Command (run inside the folder) | Port |
|---|---|---|---|
| Q1 Live Search (jQuery)        | q1 | json-server --watch db.json --port 3001 | 3001 |
| Q2 Employee Toggle (XHR PATCH) | q2 | json-server --watch db.json --port 3002 | 3002 |
| Q3 Task Manager (jQuery)       | q3 | json-server --watch db.json --port 3003 | 3003 |
| Q4 Dashboard (Promise.all)     | q4 | json-server --watch db.json --port 3004 | 3004 |
| Q5 Timetable (Fetch)           | q5 | json-server --watch db.json --port 3005 | 3005 |
| Q6 Registration (Axios)        | q6 | json-server --watch db.json --port 3006 | 3006 |

Then open each folder's index.html in the browser.
Note: use json-server 0.17.x (v1 beta removed the ?q= full-text search that Q1 needs).
Q4 failure test: stop the server, or rename "orders" in q4/db.json, to see the warning.

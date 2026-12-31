# Architecture

- Use the generated Lovable Cloud client for account and cloud habit data; the managed environment supplies the connection so preview and published builds use the same service.
- Keep database schema changes in Lovable Database migrations; generated client and database type files must not be edited manually.

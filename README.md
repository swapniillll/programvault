# ProgramVault

A minimal, dark-themed Next.js app for searching and copying 25 programming practicals.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add your program code

All 25 program entries live in `lib/programs.ts`. Find the program and replace `code: null` with a template literal:

```ts
code: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello, ProgramVault!";
  return 0;
}`,
```

The code preview and Copy button become active automatically. The Enter key copies the selected program's full code.

## Direct program URLs

Every practical has a stable URL, for example:

- `/programs/fcfs-cpu-scheduling`
- `/programs/sjf-non-preemptive`
- `/programs/fifo-page-replacement`
- `/programs/round-robin`
- `/programs/producer-consumer`
- `/programs/shell-functions`
- `/programs/pipe-ipc`

## Deploy to Vercel

Import this folder into Vercel (or push it to a Git repository and import the repository). Vercel detects Next.js automatically. No environment variables or database are required.

## Included catalog

25 programs across CPU Scheduling (6), Page Replacement (3), Memory Allocation (3), Disk Scheduling (5), Deadlock (1), Process Synchronization (3), Shell Scripting (3), and Inter-Process Communication (1).

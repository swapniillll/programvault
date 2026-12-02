export type Program = {
  slug: string;
  name: string;
  category: string;
  language: string;
  aliases: string[];
  description: string;
  code: string | null;
};

/**
 * Add each practical's source in the `code` field when it is ready.
 * Keep it as a template literal so multi-line code can be pasted directly.
 */
export const programs: Program[] = [
  // CPU Scheduling — 6
  {
    slug: "fcfs-cpu-scheduling",
    name: "FCFS Scheduling",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["fcfs", "first come first served", "first-come-first-served", "cpu fcfs"],
    description: "First-Come, First-Served CPU scheduling algorithm.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, bt[20], wt[20], tat[20];
    float avgwt = 0, avgtat = 0;

    cout << "Enter number of processes: ";
    cin >> n;

    cout << "Enter burst times:\n";
    for(int i = 0; i < n; i++)
        cin >> bt[i];

    wt[0] = 0;

    for(int i = 1; i < n; i++)
        wt[i] = wt[i-1] + bt[i-1];

    for(int i = 0; i < n; i++)
    {
        tat[i] = wt[i] + bt[i];
        avgwt += wt[i];
        avgtat += tat[i];
    }

    cout << "\nProcess\tBT\tWT\tTAT\n";

    for(int i = 0; i < n; i++)
        cout << "P" << i+1 << "\t"
             << bt[i] << "\t"
             << wt[i] << "\t"
             << tat[i] << endl;

    cout << "\nAverage Waiting Time = " << avgwt/n;
    cout << "\nAverage Turnaround Time = " << avgtat/n;

    return 0;
}`,
  },
  {
    slug: "sjf-non-preemptive",
    name: "SJF — Non-Preemptive",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["sjf", "shortest job first", "non preemptive sjf", "sjf non preemptive", "np sjf"],
    description: "Shortest Job First scheduling without preemption.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, at[20], bt[20], ct[20], tat[20], wt[20];
    int done[20] = {0};

    cout << "Enter number of processes: ";
    cin >> n;

    for(int i = 0; i < n; i++)
    {
        cout << "Enter AT and BT for P" << i + 1 << ": ";
        cin >> at[i] >> bt[i];
    }

    int time = 0, count = 0;
    float avgWT = 0, avgTAT = 0;

    while(count < n)
    {
        int min = -1;

        for(int i = 0; i < n; i++)
        {
            if(done[i] == 0 && at[i] <= time)
            {
                if(min == -1 || bt[i] < bt[min])
                    min = i;
            }
        }

        if(min == -1)
        {
            time++;
            continue;
        }

        time += bt[min];
        ct[min] = time;
        tat[min] = ct[min] - at[min];
        wt[min] = tat[min] - bt[min];
        done[min] = 1;
        count++;
    }

    cout << "\nP\tAT\tBT\tCT\tTAT\tWT\n";
    for(int i = 0; i < n; i++)
    {
        cout << "P" << i + 1 << "\t" << at[i] << "\t" << bt[i]
             << "\t" << ct[i] << "\t" << tat[i] << "\t" << wt[i] << endl;
        avgWT += wt[i];
        avgTAT += tat[i];
    }

    cout << "\nAverage WT = " << avgWT / n;
    cout << "\nAverage TAT = " << avgTAT / n;
    return 0;
}`,
  },
  {
    slug: "sjf-preemptive-srtf",
    name: "SJF — Preemptive (SRTF)",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["srtf", "sjf preemptive", "preemptive sjf", "shortest remaining time first"],
    description: "Preemptive SJF using the Shortest Remaining Time First strategy.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, at[20], bt[20], rem[20], ct[20], tat[20], wt[20];
    cout << "Enter number of processes: ";
    cin >> n;

    for(int i = 0; i < n; i++)
    {
        cout << "Enter AT and BT for P" << i + 1 << ": ";
        cin >> at[i] >> bt[i];
        rem[i] = bt[i];
    }

    int time = 0, count = 0;
    while(count < n)
    {
        int min = -1;
        for(int i = 0; i < n; i++)
        {
            if(rem[i] > 0 && at[i] <= time)
            {
                if(min == -1 || rem[i] < rem[min])
                    min = i;
            }
        }

        if(min == -1)
        {
            time++;
            continue;
        }

        rem[min]--;
        time++;
        if(rem[min] == 0)
        {
            ct[min] = time;
            count++;
        }
    }

    float avgWT = 0, avgTAT = 0;
    cout << "\nP\tAT\tBT\tCT\tTAT\tWT\n";
    for(int i = 0; i < n; i++)
    {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        cout << "P" << i + 1 << "\t" << at[i] << "\t" << bt[i]
             << "\t" << ct[i] << "\t" << tat[i] << "\t" << wt[i] << endl;
        avgWT += wt[i];
        avgTAT += tat[i];
    }
    cout << "\nAverage WT = " << avgWT / n;
    cout << "\nAverage TAT = " << avgTAT / n;
    return 0;
}`,
  },
  {
    slug: "priority-non-preemptive",
    name: "Priority — Non-Preemptive",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["priority", "priority scheduling", "non preemptive priority", "priority non preemptive", "np priority"],
    description: "CPU scheduling based on process priority, without preemption.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, at[20], bt[20], pr[20], ct[20], tat[20], wt[20];
    int done[20] = {0};
    cout << "Enter number of processes: ";
    cin >> n;

    for(int i = 0; i < n; i++)
    {
        cout << "Enter AT, BT and Priority for P" << i + 1 << ": ";
        cin >> at[i] >> bt[i] >> pr[i];
    }

    int time = 0, count = 0;
    while(count < n)
    {
        int best = -1;
        for(int i = 0; i < n; i++)
        {
            if(done[i] == 0 && at[i] <= time)
            {
                if(best == -1 || pr[i] < pr[best])
                    best = i;
            }
        }
        if(best == -1) { time++; continue; }

        time += bt[best];
        ct[best] = time;
        tat[best] = ct[best] - at[best];
        wt[best] = tat[best] - bt[best];
        done[best] = 1;
        count++;
    }

    float avgWT = 0, avgTAT = 0;
    cout << "\nP\tAT\tBT\tPR\tCT\tTAT\tWT\n";
    for(int i = 0; i < n; i++)
    {
        cout << "P" << i + 1 << "\t" << at[i] << "\t" << bt[i] << "\t"
             << pr[i] << "\t" << ct[i] << "\t" << tat[i] << "\t" << wt[i] << endl;
        avgWT += wt[i]; avgTAT += tat[i];
    }
    cout << "\nSmaller priority number = higher priority";
    cout << "\nAverage WT = " << avgWT / n;
    cout << "\nAverage TAT = " << avgTAT / n;
    return 0;
}`,
  },
  {
    slug: "priority-preemptive",
    name: "Priority — Preemptive",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["preemptive priority", "priority preemptive", "pp priority"],
    description: "Priority scheduling where a higher-priority process can preempt the current one.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, at[20], bt[20], pr[20], rem[20], ct[20], tat[20], wt[20];
    cout << "Enter number of processes: ";
    cin >> n;

    for(int i = 0; i < n; i++)
    {
        cout << "Enter AT, BT and Priority for P" << i + 1 << ": ";
        cin >> at[i] >> bt[i] >> pr[i];
        rem[i] = bt[i];
    }

    int time = 0, count = 0;
    while(count < n)
    {
        int best = -1;
        for(int i = 0; i < n; i++)
        {
            if(rem[i] > 0 && at[i] <= time)
            {
                if(best == -1 || pr[i] < pr[best])
                    best = i;
            }
        }
        if(best == -1) { time++; continue; }

        rem[best]--;
        time++;
        if(rem[best] == 0)
        {
            ct[best] = time;
            count++;
        }
    }

    float avgWT = 0, avgTAT = 0;
    cout << "\nP\tAT\tBT\tPR\tCT\tTAT\tWT\n";
    for(int i = 0; i < n; i++)
    {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        cout << "P" << i + 1 << "\t" << at[i] << "\t" << bt[i] << "\t"
             << pr[i] << "\t" << ct[i] << "\t" << tat[i] << "\t" << wt[i] << endl;
        avgWT += wt[i]; avgTAT += tat[i];
    }
    cout << "\nSmaller priority number = higher priority";
    cout << "\nAverage WT = " << avgWT / n;
    cout << "\nAverage TAT = " << avgTAT / n;
    return 0;
}`,
  },
  {
    slug: "round-robin",
    name: "Round Robin Scheduling",
    category: "CPU Scheduling",
    language: "C++",
    aliases: ["rr", "round robin", "round-robin", "time quantum"],
    description: "Time-sliced CPU scheduling using a fixed time quantum.",
    code: `#include <iostream>
using namespace std;

int main()
{
    int n, bt[20], rem[20], ct[20], tat[20], wt[20];
    int tq, time = 0;

    cout << "Enter number of processes: ";
    cin >> n;

    for(int i = 0; i < n; i++)
    {
        cout << "Enter BT for P" << i+1 << ": ";
        cin >> bt[i];

        rem[i] = bt[i];
    }

    cout << "Enter Time Quantum: ";
    cin >> tq;

    while(true)
    {
        bool done = true;

        for(int i = 0; i < n; i++)
        {
            if(rem[i] > 0)
            {
                done = false;

                if(rem[i] > tq)
                {
                    time += tq;
                    rem[i] -= tq;
                }
                else
                {
                    time += rem[i];
                    rem[i] = 0;
                    ct[i] = time;
                }
            }
        }

        if(done)
            break;
    }

    float avgWT = 0, avgTAT = 0;

    cout << "\nP\tBT\tCT\tTAT\tWT\n";

    for(int i = 0; i < n; i++)
    {
        tat[i] = ct[i];
        wt[i] = tat[i] - bt[i];

        cout << "P" << i+1 << "\t"
             << bt[i] << "\t"
             << ct[i] << "\t"
             << tat[i] << "\t"
             << wt[i] << endl;

        avgWT += wt[i];
        avgTAT += tat[i];
    }

    cout << "\nAverage WT = " << avgWT/n;
    cout << "\nAverage TAT = " << avgTAT/n;

    return 0;
}`,
  },

  // Page Replacement — 3
  {
    slug: "fifo-page-replacement",
    name: "FIFO Page Replacement",
    category: "Page Replacement",
    language: "C++",
    aliases: ["fifo", "first in first out", "fifo page replacement", "page replacement fifo"],
    description: "Replaces the page that entered memory first.",
    code: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, f;
    cout << "Enter number of pages: ";
    cin >> n;
    cout << "Enter number of frames: ";
    cin >> f;
    vector<int> pages(n);
    cout << "Enter reference string: ";
    for (int i = 0; i < n; i++) {
        cin >> pages[i];
    }
    vector<int> frames(f, -1);
    int fault = 0, hit = 0, pos = 0;
    for (int i = 0; i < n; i++) {
        bool found = false;
        for (int j = 0; j < f; j++) {
            if (frames[j] == pages[i]) {
                found = true;
                break;
            }
        }
        if (found) {
            hit++;
        }
        else {
            frames[pos] = pages[i];
            pos = (pos + 1) % f;
            fault++;
        }
    }
    cout << "\nPage Faults: " << fault;
    cout << "\nPage Hits: " << hit;
    return 0;
}`, 
  },
  {
    slug: "lru-page-replacement",
    name: "LRU Page Replacement",
    category: "Page Replacement",
    language: "C++",
    aliases: ["lru", "least recently used", "lru page replacement", "page replacement lru"],
    description: "Replaces the page that has not been used for the longest time.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, f;
    int pages[50], frames[10], lastUsed[10];
    int fault = 0, hit = 0, time = 0;

    cout << "Enter number of pages: ";
    cin >> n;

    cout << "Enter number of frames: ";
    cin >> f;

    cout << "Enter reference string: ";
    for(int i = 0; i < n; i++)
        cin >> pages[i];

    for(int i = 0; i < f; i++)
    {
        frames[i] = -1;
        lastUsed[i] = -1;
    }

    for(int i = 0; i < n; i++)
    {
        bool found = false;
        time++;

        for(int j = 0; j < f; j++)
        {
            if(frames[j] == pages[i])
            {
                found = true;
                lastUsed[j] = time;
                break;
            }
        }

        if(found == true)
        {
            hit++;
        }
        else
        {
            int pos = -1;

            for(int j = 0; j < f; j++)
            {
                if(frames[j] == -1)
                {
                    pos = j;
                    break;
                }
            }

            if(pos == -1)
            {
                pos = 0;

                for(int j = 1; j < f; j++)
                {
                    if(lastUsed[j] < lastUsed[pos])
                        pos = j;
                }
            }

            frames[pos] = pages[i];
            lastUsed[pos] = time;
            fault++;
        }
    }

    cout << "\nPage Faults: " << fault;
    cout << "\nPage Hits: " << hit << endl;

    return 0;
}`, 
  },
  {
    slug: "optimal-page-replacement",
    name: "Optimal Page Replacement",
    category: "Page Replacement",
    language: "C++",
    aliases: ["optimal", "opt", "optimal page replacement", "belady optimal"],
    description: "Replaces the page whose next use is farthest in the future.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n, f;
    int pages[50], frames[10];
    int fault = 0, hit = 0;

    cout << "Enter number of pages: ";
    cin >> n;

    cout << "Enter number of frames: ";
    cin >> f;

    cout << "Enter reference string: ";
    for(int i = 0; i < n; i++)
        cin >> pages[i];

    for(int i = 0; i < f; i++)
        frames[i] = -1;

    for(int i = 0; i < n; i++)
    {
        bool found = false;

        for(int j = 0; j < f; j++)
        {
            if(frames[j] == pages[i])
            {
                found = true;
                break;
            }
        }

        if(found == true)
        {
            hit++;
        }
        else
        {
            int pos = -1;

            for(int j = 0; j < f; j++)
            {
                if(frames[j] == -1)
                {
                    pos = j;
                    break;
                }
            }

            if(pos == -1)
            {
                int farthest = -1;

                for(int j = 0; j < f; j++)
                {
                    int next = -1;

                    for(int k = i + 1; k < n; k++)
                    {
                        if(frames[j] == pages[k])
                        {
                            next = k;
                            break;
                        }
                    }

                    if(next == -1)
                    {
                        pos = j;
                        break;
                    }

                    if(next > farthest)
                    {
                        farthest = next;
                        pos = j;
                    }
                }
            }

            frames[pos] = pages[i];
            fault++;
        }
    }

    cout << "\nPage Faults: " << fault;
    cout << "\nPage Hits: " << hit << endl;

    return 0;
}`, 
  },

  // Memory Allocation — 3
  {
    slug: "first-fit",
    name: "First Fit Allocation",
    category: "Memory Allocation",
    language: "C++",
    aliases: ["first fit", "first-fit", "first fit memory allocation"],
    description: "Allocates each process to the first memory block large enough to hold it.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int nb, np, block[20], process[20], alloc[20];
    cout << "Enter number of memory blocks: ";
    cin >> nb;
    cout << "Enter block sizes: ";
    for(int i = 0; i < nb; i++) cin >> block[i];

    cout << "Enter number of processes: ";
    cin >> np;
    cout << "Enter process sizes: ";
    for(int i = 0; i < np; i++) { cin >> process[i]; alloc[i] = -1; }

    for(int i = 0; i < np; i++)
    {
        for(int j = 0; j < nb; j++)
        {
            if(block[j] >= process[i])
            {
                alloc[i] = j;
                block[j] -= process[i];
                break;
            }
        }
    }

    cout << "\nProcess\tSize\tBlock\n";
    for(int i = 0; i < np; i++)
    {
        cout << "P" << i + 1 << "\t" << process[i] << "\t";
        if(alloc[i] == -1) cout << "Not allocated\n";
        else cout << alloc[i] + 1 << endl;
    }
    return 0;
}`,
  },
  {
    slug: "best-fit",
    name: "Best Fit Allocation",
    category: "Memory Allocation",
    language: "C++",
    aliases: ["best fit", "best-fit", "best fit memory allocation"],
    description: "Allocates each process to the smallest suitable free memory block.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int nb, np, block[20], process[20], alloc[20];
    cout << "Enter number of memory blocks: ";
    cin >> nb;
    cout << "Enter block sizes: ";
    for(int i = 0; i < nb; i++) cin >> block[i];

    cout << "Enter number of processes: ";
    cin >> np;
    cout << "Enter process sizes: ";
    for(int i = 0; i < np; i++) { cin >> process[i]; alloc[i] = -1; }

    for(int i = 0; i < np; i++)
    {
        int best = -1;
        for(int j = 0; j < nb; j++)
            if(block[j] >= process[i] && (best == -1 || block[j] < block[best]))
                best = j;
        if(best != -1)
        {
            alloc[i] = best;
            block[best] -= process[i];
        }
    }

    cout << "\nProcess\tSize\tBlock\n";
    for(int i = 0; i < np; i++)
    {
        cout << "P" << i + 1 << "\t" << process[i] << "\t";
        if(alloc[i] == -1) cout << "Not allocated\n";
        else cout << alloc[i] + 1 << endl;
    }
    return 0;
}`,
  },
  {
    slug: "worst-fit",
    name: "Worst Fit Allocation",
    category: "Memory Allocation",
    language: "C++",
    aliases: ["worst fit", "worst-fit", "worst fit memory allocation"],
    description: "Allocates each process to the largest available memory block.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int nb, np, block[20], process[20], alloc[20];
    cout << "Enter number of memory blocks: ";
    cin >> nb;
    cout << "Enter block sizes: ";
    for(int i = 0; i < nb; i++) cin >> block[i];

    cout << "Enter number of processes: ";
    cin >> np;
    cout << "Enter process sizes: ";
    for(int i = 0; i < np; i++) { cin >> process[i]; alloc[i] = -1; }

    for(int i = 0; i < np; i++)
    {
        int worst = -1;
        for(int j = 0; j < nb; j++)
            if(block[j] >= process[i] && (worst == -1 || block[j] > block[worst]))
                worst = j;
        if(worst != -1)
        {
            alloc[i] = worst;
            block[worst] -= process[i];
        }
    }

    cout << "\nProcess\tSize\tBlock\n";
    for(int i = 0; i < np; i++)
    {
        cout << "P" << i + 1 << "\t" << process[i] << "\t";
        if(alloc[i] == -1) cout << "Not allocated\n";
        else cout << alloc[i] + 1 << endl;
    }
    return 0;
}`,
  },

  // Disk Scheduling — 5
  {
    slug: "fcfs-disk-scheduling",
    name: "FCFS Disk Scheduling",
    category: "Disk Scheduling",
    language: "C++",
    aliases: ["fcfs disk", "disk fcfs", "fcfs disk scheduling", "first come first served disk"],
    description: "Services disk requests in the order they arrive.",
    code: String.raw`#include <iostream>
#include <cstdlib>
using namespace std;

int main()
{
    int n, head, req[50], total = 0;
    cout << "Enter number of requests: "; cin >> n;
    cout << "Enter request queue: ";
    for(int i = 0; i < n; i++) cin >> req[i];
    cout << "Enter initial head position: "; cin >> head;

    cout << "Head movement: " << head;
    for(int i = 0; i < n; i++)
    {
        total += abs(head - req[i]);
        head = req[i];
        cout << " -> " << head;
    }
    cout << "\nTotal head movement = " << total;
    return 0;
}`,
  },
  {
    slug: "sstf-disk-scheduling",
    name: "SSTF Disk Scheduling",
    category: "Disk Scheduling",
    language: "C++",
    aliases: ["sstf", "shortest seek time first"],
    description: "Selects the pending disk request closest to the current head position.",
    code: String.raw`#include <iostream>
#include <cstdlib>
using namespace std;

int main()
{
    int n, head, req[50], done[50] = {0}, total = 0;
    cout << "Enter number of requests: "; cin >> n;
    cout << "Enter request queue: ";
    for(int i = 0; i < n; i++) cin >> req[i];
    cout << "Enter initial head position: "; cin >> head;

    cout << "Head movement: " << head;
    for(int k = 0; k < n; k++)
    {
        int best = -1;
        for(int i = 0; i < n; i++)
            if(!done[i] && (best == -1 || abs(head - req[i]) < abs(head - req[best])))
                best = i;
        total += abs(head - req[best]);
        head = req[best];
        done[best] = 1;
        cout << " -> " << head;
    }
    cout << "\nTotal head movement = " << total;
    return 0;
}`,
  },
  {
    slug: "scan-disk-scheduling",
    name: "SCAN Disk Scheduling",
    category: "Disk Scheduling",
    language: "C++",
    aliases: ["scan", "elevator algorithm", "scan disk"],
    description: "Moves the disk head in one direction, servicing requests along the way.",
    code: String.raw`#include <iostream>
#include <algorithm>
#include <cstdlib>
using namespace std;

int main()
{
    int n, head, size, req[50], total = 0, split = 0;
    char dir;
    cout << "Enter number of requests: "; cin >> n;
    cout << "Enter request queue: ";
    for(int i = 0; i < n; i++) cin >> req[i];
    cout << "Enter initial head, disk size, direction (L/R): ";
    cin >> head >> size >> dir;
    sort(req, req + n);
    while(split < n && req[split] < head) split++;

    cout << "Head movement: " << head;
    if(dir == 'R' || dir == 'r')
    {
        for(int i = split; i < n; i++) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        total += abs(head - (size - 1)); head = size - 1; cout << " -> " << head;
        for(int i = split - 1; i >= 0; i--) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    else
    {
        for(int i = split - 1; i >= 0; i--) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        total += head; head = 0; cout << " -> " << head;
        for(int i = split; i < n; i++) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    cout << "\nTotal head movement = " << total;
    return 0;
}`,
  },
  {
    slug: "c-scan-disk-scheduling",
    name: "C-SCAN Disk Scheduling",
    category: "Disk Scheduling",
    language: "C++",
    aliases: ["c-scan", "cscan", "circular scan", "c-scan disk"],
    description: "Services requests in one direction, then returns to the beginning of the disk.",
    code: String.raw`#include <iostream>
#include <algorithm>
#include <cstdlib>
using namespace std;

int main()
{
    int n, head, size, req[50], total = 0, split = 0;
    char dir;
    cout << "Enter number of requests: "; cin >> n;
    cout << "Enter request queue: ";
    for(int i = 0; i < n; i++) cin >> req[i];
    cout << "Enter initial head, disk size, direction (L/R): ";
    cin >> head >> size >> dir;
    sort(req, req + n);
    while(split < n && req[split] < head) split++;

    cout << "Head movement: " << head;
    if(dir == 'R' || dir == 'r')
    {
        for(int i = split; i < n; i++) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        total += abs(head - (size - 1)); head = size - 1; cout << " -> " << head;
        total += size - 1; head = 0; cout << " -> " << head;
        for(int i = 0; i < split; i++) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    else
    {
        for(int i = split - 1; i >= 0; i--) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        total += head; head = 0; cout << " -> " << head;
        total += size - 1; head = size - 1; cout << " -> " << head;
        for(int i = n - 1; i >= split; i--) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    cout << "\nTotal head movement = " << total;
    return 0;
}`,
  },
  {
    slug: "look-disk-scheduling",
    name: "LOOK Disk Scheduling",
    category: "Disk Scheduling",
    language: "C++",
    aliases: ["look", "look disk scheduling"],
    description: "Like SCAN, but reverses direction at the last pending request.",
    code: String.raw`#include <iostream>
#include <algorithm>
#include <cstdlib>
using namespace std;

int main()
{
    int n, head, req[50], total = 0;
    char dir;
    cout << "Enter number of requests: "; cin >> n;
    cout << "Enter request queue: ";
    for(int i = 0; i < n; i++) cin >> req[i];
    cout << "Enter initial head and direction (L/R): "; cin >> head >> dir;
    sort(req, req + n);

    cout << "Head movement: " << head;
    if(dir == 'R' || dir == 'r')
    {
        for(int i = 0; i < n; i++) if(req[i] >= head) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        for(int i = n - 1; i >= 0; i--) if(req[i] < head) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    else
    {
        for(int i = n - 1; i >= 0; i--) if(req[i] <= head) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
        for(int i = 0; i < n; i++) if(req[i] > head) { total += abs(head-req[i]); head=req[i]; cout << " -> " << head; }
    }
    cout << "\nTotal head movement = " << total;
    return 0;
}`,
  },

  // Shell Scripting — 1
  {
    slug: "shell-functions",
    name: "Shell Functions",
    category: "Shell Scripting",
    language: "Bash",
    aliases: ["shell", "bash", "shell functions", "shell script", "linux shell"],
    description: "Menu-driven shell script for common file and directory operations.",
    code: String.raw`#!/bin/bash

while true
do
    echo "------ SHELL FUNCTIONS ------"
    echo "1. Display Date"
    echo "2. Display Calendar"
    echo "3. Show Current Directory"
    echo "4. List Files"
    echo "5. Create Directory"
    echo "6. Create File"
    echo "7. Display File Content"
    echo "8. Copy File"
    echo "9. Rename File"
    echo "10. Delete File"
    echo "0. Exit"

    echo "Enter your choice:"
    read ch

    case $ch in
        1) date ;;
        2) cal ;;
        3) pwd ;;
        4) ls -l ;;
        5)
            echo "Enter directory name:"
            read d
            mkdir -p "$d"
            ;;
        6)
            echo "Enter file name:"
            read f
            touch "$f"
            ;;
        7)
            echo "Enter file name:"
            read f
            cat "$f"
            ;;
        8)
            echo "Enter source file:"
            read a
            echo "Enter destination:"
            read b
            cp "$a" "$b"
            ;;
        9)
            echo "Enter old file name:"
            read a
            echo "Enter new file name:"
            read b
            mv "$a" "$b"
            ;;
        10)
            echo "Enter file name:"
            read f
            rm -i "$f"
            ;;
        0)
            echo "Exiting..."
            break
            ;;
        *)
            echo "Invalid choice"
            ;;
    esac
done`,
  },

  // Inter-Process Communication — 1
  {
    slug: "pipe-ipc",
    name: "Pipe / IPC",
    category: "Inter-Process Communication",
    language: "C",
    aliases: ["pipe", "ipc", "pipe ipc", "unnamed pipe", "inter process communication"],
    description: "Uses an unnamed pipe to send a message from a parent process to a child process.",
    code: String.raw`#include <stdio.h>
#include <unistd.h>
#include <string.h>
#include <sys/wait.h>
#include <stdlib.h>

int main() {
    int fd[2];
    pid_t pid;
    char message[] = "Hello Child Process";
    char buffer[100];
    pipe(fd);
    pid = fork();
    if (pid < 0) {
        printf("Process creation failed");
        return 1;
    }

    else if (pid == 0) {
        close(fd[1]);
        int n = read(fd[0], buffer, sizeof(buffer) - 1);
        buffer[n] = '\0';
        printf("Child received: %s\n", buffer);
        close(fd[0]);
        exit(0);
    }

    else {
        close(fd[0]);
        write(fd[1], message, strlen(message));
        close(fd[1]);
        wait(NULL);
        printf("Parent process completed\n");
    }
    return 0;
}`,
  },

  // Deadlock — 1
  {
    slug: "bankers-algorithm",
    name: "Banker’s Algorithm",
    category: "Deadlock",
    language: "C++",
    aliases: ["bankers", "banker's algorithm", "banker algorithm", "deadlock avoidance", "safe sequence"],
    description: "Checks whether resource allocation leaves the system in a safe state.",
    code: String.raw`#include <iostream>
using namespace std;

int main()
{
    int n = 5, r = 3;
    int alloc[5][3], max[5][3], need[5][3];
    int avail[3], work[3], finish[5] = {0};
    int safe[5], count = 0;

    cout << "Enter Allocation Matrix (5 x 3):\n";
    for(int i = 0; i < n; i++)
        for(int j = 0; j < r; j++) cin >> alloc[i][j];

    cout << "Enter Max Matrix (5 x 3):\n";
    for(int i = 0; i < n; i++)
        for(int j = 0; j < r; j++) cin >> max[i][j];

    cout << "Enter Available Resources (3 values):\n";
    for(int j = 0; j < r; j++) { cin >> avail[j]; work[j] = avail[j]; }

    cout << "Need Matrix (Max - Allocation):\n";
    for(int i = 0; i < n; i++)
    {
        for(int j = 0; j < r; j++)
        {
            need[i][j] = max[i][j] - alloc[i][j];
            cout << need[i][j] << " ";
        }
        cout << endl;
    }

    while(count < n)
    {
        int found = 0;
        for(int i = 0; i < n; i++)
        {
            if(finish[i] == 0)
            {
                int j;
                for(j = 0; j < r; j++)
                    if(need[i][j] > work[j]) break;

                if(j == r)
                {
                    for(int k = 0; k < r; k++) work[k] += alloc[i][k];
                    safe[count++] = i;
                    finish[i] = 1;
                    found = 1;
                }
            }
        }
        if(found == 0) break;
    }

    if(count == n)
    {
        cout << "System is SAFE\nSafe Sequence: ";
        for(int i = 0; i < n; i++) cout << "P" << safe[i] << " ";
    }
    else cout << "System is UNSAFE";

    return 0;
}`,
  },

  // Process Synchronization — 1
  {
    slug: "producer-consumer",
    name: "Producer–Consumer Problem",
    category: "Process Synchronization",
    language: "C++",
    aliases: ["prod", "conn", "producer consumer", "producer-consumer", "pnc", "bounded buffer", "semaphore producer consumer", "thread producer consumer", "cpp producer consumer"],
    description: "Coordinates producers and consumers sharing a bounded buffer.",
    code: String.raw`#include <iostream>
#include <thread>
#include <mutex>
#include <semaphore>
#include <queue>
using namespace std;

queue<int> buffer;
mutex m;

counting_semaphore<3> emptySlots(3);
counting_semaphore<3> full(0);

// Producer function
void producer()
{
    for(int i = 1; i <= 5; i++)
    {
        emptySlots.acquire();

        m.lock();

        buffer.push(i);
        cout << "Produced: " << i << endl;

        m.unlock();

        full.release();
    }
}

// Consumer function
void consumer()
{
    for(int i = 1; i <= 5; i++)
    {
        full.acquire();

        m.lock();

        int item = buffer.front();
        buffer.pop();

        cout << "Consumed: " << item << endl;

        m.unlock();

        emptySlots.release();
    }
}

int main()
{
    thread p(producer);
    thread c(consumer);

    p.join();
    c.join();

    cout << "Execution completed!" << endl;

    return 0;
}`,
  },

  {
    slug: "producer-consumer-posix-semaphore",
    name: "Producer–Consumer (POSIX Semaphore + Mutex)",
    category: "Process Synchronization",
    language: "C++",
    aliases: ["posix semaphore", "pthread producer consumer", "semaphore mutex", "bounded buffer pthread"],
    description: "Linux/POSIX bounded-buffer example using pthreads, two semaphores and a mutex.",
    code: String.raw`#include <iostream>
#include <pthread.h>
#include <semaphore.h>
using namespace std;

#define SIZE 5
int buffer[SIZE], in = 0, out = 0;
sem_t emptySlots, full;
pthread_mutex_t mutex;

void* producer(void* arg)
{
    for(int i = 1; i <= 5; i++)
    {
        sem_wait(&emptySlots);
        pthread_mutex_lock(&mutex);
        buffer[in] = i;
        cout << "Produced: " << i << endl;
        in = (in + 1) % SIZE;
        pthread_mutex_unlock(&mutex);
        sem_post(&full);
    }
    return NULL;
}

void* consumer(void* arg)
{
    for(int i = 1; i <= 5; i++)
    {
        sem_wait(&full);
        pthread_mutex_lock(&mutex);
        int item = buffer[out];
        cout << "Consumed: " << item << endl;
        out = (out + 1) % SIZE;
        pthread_mutex_unlock(&mutex);
        sem_post(&emptySlots);
    }
    return NULL;
}

int main()
{
    pthread_t p, c;
    sem_init(&emptySlots, 0, SIZE);
    sem_init(&full, 0, 0);
    pthread_mutex_init(&mutex, NULL);
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, NULL);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    sem_destroy(&emptySlots);
    sem_destroy(&full);
    pthread_mutex_destroy(&mutex);
    cout << "Execution completed!" << endl;
    return 0;
}`,
  },
  {
    slug: "producer-consumer-condition-variable",
    name: "Producer–Consumer (Condition Variable)",
    category: "Process Synchronization",
    language: "C++",
    aliases: ["condition variable", "condition variables", "cv producer consumer", "thread synchronization condition variable"],
    description: "Producer-Consumer example using C++ threads, a mutex, and a condition variable.",
    code: String.raw`#include <iostream>
#include <thread>
#include <mutex>
#include <condition_variable>
#include <queue>
using namespace std;

queue<int> buffer;
mutex m;
condition_variable cv;

void producer()
{
    for(int i = 1; i <= 5; i++)
    {
        {
            lock_guard<mutex> lock(m);
            buffer.push(i);
            cout << "Produced: " << i << endl;
        }
        cv.notify_one();
    }
}

void consumer()
{
    for(int i = 1; i <= 5; i++)
    {
        unique_lock<mutex> lock(m);
        cv.wait(lock, [] { return !buffer.empty(); });
        int item = buffer.front();
        buffer.pop();
        cout << "Consumed: " << item << endl;
    }
}

int main()
{
    thread p(producer);
    thread c(consumer);
    p.join();
    c.join();
    cout << "Execution completed!" << endl;
    return 0;
}`,
  },
  {
    slug: "disk-space-usage",
    name: "Disk Space Usage",
    category: "Shell Scripting",
    language: "Bash",
    aliases: ["df", "disk usage", "disk space", "filesystem space", "shell disk space usage"],
    description: "Displays total, used, available disk space and usage percentage for a filesystem.",
    code: String.raw`#!/bin/bash

echo "DISK SPACE USAGE"
df -h /

# Size = total space
# Used = used space
# Avail = available space
# Use% = usage percentage`,
  },
  {
    slug: "file-permissions",
    name: "File Permissions and Ownership",
    category: "Shell Scripting",
    language: "Bash",
    aliases: ["chmod", "chown", "permissions", "file permissions", "ownership", "755"],
    description: "Displays file permissions and demonstrates chmod and chown commands.",
    code: String.raw`#!/bin/bash

echo "FILE PERMISSION DEMO"
read -p "Enter file name: " f

if [ -e "$f" ]
then
    echo "Current permissions:"
    ls -l "$f"

    echo "1. Give execute permission"
    echo "2. Set permission to 755"
    echo "3. Remove write permission"
    read -p "Enter choice: " ch

    case $ch in
        1) chmod u+x "$f" ;;
        2) chmod 755 "$f" ;;
        3) chmod u-w "$f" ;;
        *) echo "Invalid choice" ;;
    esac

    echo "Updated permissions:"
    ls -l "$f"
else
    echo "File does not exist"
fi

# Ownership example (run only when permitted):
# sudo chown username "$f"`,
  },
];

export const categories = [
  "CPU Scheduling",
  "Page Replacement",
  "Memory Allocation",
  "Disk Scheduling",
  "Deadlock",
  "Process Synchronization",
  "Shell Scripting",
  "Inter-Process Communication",
] as const;

export function getProgramBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[–—]/g, "-").replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchPrograms(query: string) {
  const needle = normalize(query);
  if (!needle) return programs;

  return programs
    .map((program, index) => {
      const name = normalize(program.name);
      const slug = normalize(program.slug);
      const aliases = program.aliases.map(normalize);
      const category = normalize(program.category);
      let score = 0;

      if (name === needle || slug === needle) score = 100;
      else if (aliases.includes(needle)) score = 95;
      else if (name.startsWith(needle)) score = 85;
      else if (aliases.some((alias) => alias.startsWith(needle))) score = 80;
      else if (name.includes(needle) || slug.includes(needle)) score = 65;
      else if (aliases.some((alias) => alias.includes(needle))) score = 60;
      else if (category.includes(needle)) score = 40;
      else {
        const terms = needle.split(" ").filter(Boolean);
        const haystack = [name, slug, category, ...aliases].join(" ");
        if (terms.every((term) => haystack.includes(term))) score = 30;
      }

      return { program, score, index };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((result) => result.program);
}

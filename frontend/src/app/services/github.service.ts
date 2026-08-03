import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';

export interface Project {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  github: string;
  live: string;
}

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private http = inject(HttpClient);
  private username = 'KassemDiaa';
  private apiUrl = `https://api.github.com/users/${this.username}/repos?sort=updated&per_page=100`;

  getProjects(): Observable<Project[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(repos => {
        return repos
          .filter(repo => !repo.fork) // Filter out forks
          .map((repo, index) => {
            // Assign custom mockup images dynamically
            const imageIndex = (index % 3) + 1;
            const image = `project${imageIndex}.jpg`;

            // Extract technologies
            const tags: string[] = [];
            if (repo.language) {
              tags.push(repo.language);
            }
            if (repo.topics && Array.isArray(repo.topics)) {
              tags.push(...repo.topics.slice(0, 3));
            }

            // Format repository names
            const formattedTitle = repo.name
              .replace(/[-_]/g, ' ')
              .replace(/\b\w/g, (char: string) => char.toUpperCase());

            const category = repo.language || 'Web Apps';

            return {
              title: formattedTitle,
              description: repo.description || 'A software development project hosted on GitHub.',
              image: image,
              category: category,
              tags: tags,
              github: repo.html_url,
              live: repo.homepage || repo.html_url
            };
          });
      }),
      catchError(error => {
        console.warn('GitHub API rate limit or network issue. Loading local fallback projects.', error);
        return of([
          {
            title: 'SaaS Analytics Dashboard',
            description: 'A premium client analytics dashboard featuring interactive telemetry data charts, session tracking metrics, and responsive telemetry cards.',
            image: 'project1.jpg',
            category: 'Angular',
            tags: ['Angular', 'TypeScript', 'RxJS', 'CSS Grid'],
            github: 'https://github.com',
            live: 'https://google.com'
          },
          {
            title: 'Fashion Store E-Commerce',
            description: 'A minimalist fashion storefront interface complete with product grids, catalog search filters, custom cart mechanics, and checkout portals.',
            image: 'project2.jpg',
            category: 'Web Apps',
            tags: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
            github: 'https://github.com',
            live: 'https://google.com'
          },
          {
            title: 'Team Kanban Workspace',
            description: 'A collaborative workflow platform that supports team taskboards, interactive cards drag-and-drop, state progression tracking, and user tags.',
            image: 'project3.jpg',
            category: 'Angular',
            tags: ['Angular', 'CdkDrag', 'WebSockets', 'CSS Variables'],
            github: 'https://github.com',
            live: 'https://google.com'
          }
        ]);
      })
    );
  }
}

import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { GithubService } from '../../services/github.service';

interface Metric {
  value: string;
  label: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  private githubService = inject(GithubService);

  projectCount = signal<string>('...');

  // Computed metrics signal that updates reactively once project count is loaded
  metrics = computed<Metric[]>(() => [
    { value: '3+', label: 'Years Experience' },
    { value: this.projectCount(), label: 'Projects Completed' },
    { value: '15+', label: 'Happy Clients' }
  ]);

  ngOnInit() {
    this.githubService.getProjects().subscribe({
      next: (projects) => {
        this.projectCount.set(projects.length.toString());
      },
      error: (err) => {
        console.error('Error fetching project count in About component', err);
        this.projectCount.set('0');
      }
    });
  }
}

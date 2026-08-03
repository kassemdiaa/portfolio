import { Component, HostListener, OnInit, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  themeService = inject(ThemeService);
  isMobileMenuOpen = false;
  activeSection = 'home';

  private sections = ['home', 'about', 'skills', 'projects'];

  ngOnInit() {
    this.checkActiveSection();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  setActive(section: string) {
    this.activeSection = section;
  }

  closeMobileMenu(section: string) {
    this.activeSection = section;
    this.isMobileMenuOpen = false;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkActiveSection();
  }

  private checkActiveSection() {
    if (typeof window === 'undefined') return;

    const scrollPosition = window.scrollY + 120; // Offset for header spacing

    for (const section of this.sections) {
      const element = document.getElementById(section);
      if (element) {
        const top = element.offsetTop;
        const height = element.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          this.activeSection = section;
        }
      }
    }
  }
}

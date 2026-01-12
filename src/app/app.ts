import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ToolsComponent } from './components/tools/tools.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { Footer } from "./components/footer/footer";
import { JourneyComponent } from './components/journey/journey.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ToolsComponent,
    JourneyComponent,
    ProjectsComponent,
    ContactComponent,
    BackToTopComponent,
    Footer
  ],
  templateUrl: './app.html',
})
export class AppComponent {
  currentYear = new Date().getFullYear();
}
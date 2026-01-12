import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Skill } from '../../models/skill.model';

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tools.html',
})
export class ToolsComponent implements OnInit {
  backendSkills: Skill[] = [];
  frontendSkills: Skill[] = [];
  databaseSkills: Skill[] = [];
  toolsSkills: Skill[] = [];
  activeTab: string = 'frontend';

  constructor(private dataService: DataService, private sanitizer: DomSanitizer) { }

  getSafeIcon(icon: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(icon);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
  ngOnInit(): void {
    const skills = this.dataService.getSkills();
    this.backendSkills = skills.filter(s => s.category === 'backend');
    this.frontendSkills = skills.filter(s => s.category === 'frontend');
    this.databaseSkills = skills.filter(s => s.category === 'database');
    this.toolsSkills = skills.filter(s => s.category === 'tools');
  }
}
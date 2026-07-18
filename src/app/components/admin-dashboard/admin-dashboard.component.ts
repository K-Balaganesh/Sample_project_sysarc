import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {
  menus = [
    {
      name: 'Outside API',
      expanded: false,
      children: [
        { name: 'OCR', route: '/ocr' },
        { name: 'Name Match', route: '/name-match' }
      ]
    }
  ];

  toggleSubmenu(menu: any) {
    menu.expanded = !menu.expanded;
  }
}

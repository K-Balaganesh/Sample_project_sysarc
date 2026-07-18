import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ApiAccessService } from 'src/app/services/api-access.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  allowedPages: { name: string; path: string }[] = [];

  constructor(private apiAccessService: ApiAccessService, private authService: AuthService) {}

  ngOnInit(): void {
    const username = this.authService.getUsername();
    this.apiAccessService.getUserApiAccess(username).subscribe((data: string[]) => {
      // Define available routes based on allowed API access
      const allPages = [
        { name: 'Customer API', path: '/customer-api' },
        { name: 'OCR API', path: '/ocr-api' },
        { name: 'Outside API', path: '/outside-api' },
      ];

      // Filter pages based on access
      this.allowedPages = allPages.filter(page => data.includes(page.path));
    });
  }
}

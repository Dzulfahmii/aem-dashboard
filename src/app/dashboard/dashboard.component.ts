import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  donutData: any[] = [];
  barData: any[] = [];
  tableData: any[] = [];
  tableColumns: string[] = [];
  isLoading = true;
  errorMessage = '';

  colorScheme: any = {
    domain: ['#1565c0', '#42a5f5', '#90caf9', '#bbdefb', '#0d47a1']
  };

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (response: any) => {
        console.log('Dashboard API response:', response);

        this.donutData = response.chartDonut || [];
        this.barData = response.chartBar || [];
        this.tableData = response.tableUsers || [];

        if (this.tableData.length > 0) {
          this.tableColumns = Object.keys(this.tableData[0]);
        }

        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Dashboard API error:', err);
        this.errorMessage = 'Failed to load dashboard data.';
        this.isLoading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
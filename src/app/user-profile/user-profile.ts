import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { TuiBadgeNotification } from '@taiga-ui/kit';
import { TuiButton, TuiTitle } from '@taiga-ui/core';
import { TuiHeader } from '@taiga-ui/layout';

@Component({
  imports: [TuiBadgeNotification, TuiButton, TuiHeader, TuiTitle],
  selector: 'app-user-profile',
  styleUrl: './user-profile.scss',
  templateUrl: './user-profile.html',
})
export default class UserProfile {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  protected userId3: string | null;
  protected userId = signal('');

  constructor() {
    this.route.queryParams.subscribe((params: Params) => {
      const sort = params['sort'] || 'price';
      const page = Number(params['page']) || 1;
      // this.loadProducts(sort, page);
    });
    this.route.params.subscribe((params) => {
      this.userId.set(params['id']);
    });
    // Example URL: https://www.angular.dev/users/123?role=admin&status=active#contact

    // Access route parameters from snapshot
    this.userId3 = this.route.snapshot.paramMap.get('id');

    // Access multiple route elements
    const snapshot = this.route.snapshot;
    console.log({
      url: snapshot.url, // Array of UrlSegments matched by this route
      // Route parameters object: {id: '123'}
      params: snapshot.params,
      // Query parameters object: {role: 'admin', status: 'active'}
      queryParams: snapshot.queryParams, // Query parameters
    });
  }

  updateSort(event: Event) {
    const sort = (event.target as HTMLSelectElement).value;
    this.router.navigate([], {
      queryParams: { sort },
      queryParamsHandling: 'merge',
    });
  }
}

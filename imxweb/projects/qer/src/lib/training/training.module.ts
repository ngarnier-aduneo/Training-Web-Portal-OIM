import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentsComponent } from './departments/departments.component';
import { ClassloggerService, DataSourceToolbarModule, DataTableModule, MenuService, RouteGuardService } from 'qbm';
import { RouterModule, Routes } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

const routes: Routes = [
  {
    path: 'training-page',
    component: DepartmentsComponent,
    canActivate: [RouteGuardService],
    resolve: [RouteGuardService]
  }
];

@NgModule({
  declarations: [
    DepartmentsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    DataSourceToolbarModule,
    DataTableModule,
    MatCardModule
  ]
})
export class TrainingModule {

  constructor(
    private readonly menuService: MenuService,
    logger: ClassloggerService
  ) {
    logger.info(this, '▶️ TrainingModule loaded');
    this.setupMenu();
  }

  private setupMenu(): void {
    this.menuService.addMenuFactories((preProps: string[], features: string[]) => ({
      id: 'ROOT_Training',
      title: 'Training',
      sorting: '40',
      route: 'training-page'
    }));
  }

}

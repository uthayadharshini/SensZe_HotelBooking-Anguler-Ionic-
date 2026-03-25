import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Page5loginPage } from './page5login.page';

describe('Page5loginPage', () => {
  let component: Page5loginPage;
  let fixture: ComponentFixture<Page5loginPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Page5loginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

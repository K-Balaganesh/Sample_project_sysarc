import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatesamplepageComponent } from './updatesamplepage.component';

describe('UpdatesamplepageComponent', () => {
  let component: UpdatesamplepageComponent;
  let fixture: ComponentFixture<UpdatesamplepageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdatesamplepageComponent]
    });
    fixture = TestBed.createComponent(UpdatesamplepageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

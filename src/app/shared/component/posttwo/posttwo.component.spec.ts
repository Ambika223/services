import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PosttwoComponent } from './posttwo.component';

describe('PosttwoComponent', () => {
  let component: PosttwoComponent;
  let fixture: ComponentFixture<PosttwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PosttwoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PosttwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

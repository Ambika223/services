import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostthreeComponent } from './postthree.component';

describe('PostthreeComponent', () => {
  let component: PostthreeComponent;
  let fixture: ComponentFixture<PostthreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostthreeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostthreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/postinterface';

@Component({
  selector: 'app-postone',
  templateUrl: './postone.component.html',
  styleUrls: ['./postone.component.scss']
})
export class PostoneComponent implements OnInit {
  postsArr: Array<Ipost> = []
  private postService = new PostService()
  constructor() { }


  @ViewChild('title') title!: ElementRef
  @ViewChild('body') body!: ElementRef
  ngOnInit(): void {
    this.postsArr = this.postService.fetchPost()
  }

  onAddPost() {
    let newPost: Ipost = {
      title: this.title.nativeElement.value,
      body: this.body.nativeElement.value,
      id: Date.now()
    }
    console.log(newPost)
  }


}

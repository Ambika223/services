import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/postinterface';

@Component({
  selector: 'app-posttwo',
  templateUrl: './posttwo.component.html',
  styleUrls: ['./posttwo.component.scss']
})
export class PosttwoComponent implements OnInit {
  postsArr: Array<Ipost> = []
  private postService = new PostService()
  constructor(
  ) { }

  ngOnInit(): void {
    this.postsArr = this.postService.fetchPost()
  }

  onRemove(id: number) {
    console.log(id)
    this.postService.removePost(id)
  }
}

import React, { Component } from "react";

class DetailPost extends Component {
  render() {
    const { id, title, content, author } = this.props.post;
    return (
        <div style={{ padding: "10px", margin: "10px" }}>
        <small>Mã bài viết: {id}</small>
        <h3>{title}</h3>
        <p>{content}</p>
            <p><b>Tác giả:</b> {author}</p>
      </div>
    );
  }
}

class ListPost extends Component {
  state = {
    posts: [
      { id: 1, title: "Tại sao lên học react", content: "sjkhfgksudhnfksdhnfoisdjhfiko", author: "Đa vít" },
      { id: 2, title: "học react để làm gì", content: "sfjughsdifhdksiufhjkiladsjf", author: "Đa vít" },
      { id: 3, title: "state trong react", content: "jsdfghksdhfksdjhfiksdhjfs", author: "Đa vít" }
    ]
  };

  render() {
    return (
      <div>
        <h2>Danh sách bài viết</h2>
        {this.state.posts.map((post) => (
          <DetailPost key={post.id} post={post} />
        ))}
      </div>
    );
  }
}

export default ListPost;

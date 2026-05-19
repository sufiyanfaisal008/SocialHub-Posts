import React from 'react'
import './post.css'
import { IoShareSharp } from "react-icons/io5"; 
import { BiLike } from "react-icons/bi";
import { FaComment } from "react-icons/fa";

const Post = (props) => {
  return (
    <div className="post-card">

      <div className="post-header">
        {props.dp ? (
          <img src={props.dp} alt="User DP" className="post-dp" />
        ) : (
          <div className="post-dp-placeholder">{props.name ? props.name.toString()[0] : 'U'}</div>
        )}
        <div className="post-user-info">
          <h3 className="post-username">{props.name}</h3>
          <span className="post-time">{props.time}</span>
        </div>
      </div>

      <div className="post-body">
        <h2 className="post-title">{props.title}</h2>
      </div>

      {props.post && (
        <div className="post-image-container">
          <img src={props.post} alt="Post Content" className="post-main-image" />
        </div>
      )}

      <p className="post-content">{props.content}</p>

      <div className="post-actions">
        <button className="action-btn like-btn">
          <BiLike size={18} /> 
          Like
        </button>
        <button className="action-btn comment-btn">
          <FaComment size={16} /> 
          Comment
        </button>
        <button className="action-btn share-btn">
          <IoShareSharp size={18} /> 
          Share
        </button>
      </div>
    </div>
  )
}

export default Post
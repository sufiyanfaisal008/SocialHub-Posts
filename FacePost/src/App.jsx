import { useState } from 'react'
import './App.css'

import './component/post.css'


import Post from './component/post' 
import image1 from './assets/image1.avif'
import image2 from './assets/image2.avif'
import image3 from './assets/image3.jpg'
import image4 from './assets/image4.webp'


import post1 from './assets/post1.jpg' 
import post2 from './assets/post2.jpg' 
import post3 from './assets/post3.jpeg' 
import post4 from './assets/post4.jpg' 

function App() {
  const postData = [
    {
      dp: image1,
      post: post1,
      Name: 'Shamvil Sheikh',
      time: '2 hours ago',
      title: 'Beautiful Day Out! 🌞',
      content: 'The weather today was absolutely phenomenal, so catching up with the crew outdoors was a must. After weeks of continuous hustle and grey rainy days, stepping into the warm bright sunshine felt incredibly refreshing. We ended up walking around the city, sharing countless laughs, and capturing this beautiful moment to lock in the memory forever. It is amazing how a simple day spent with great friends can completely recharge your system and lift your spirits. I honestly could not have asked for a better weekend escape. Hoping everyone else out there had an equally amazing and relaxing day!'
    },
    {
      dp: image2,
      post: post2,
      Name: 'Abdullah Rao',
      time: '5 hours ago',
      title: 'diet Plan 💻',
      content: 'My journey into React development is getting more exciting by the day, and mastering components feels like a superpower! Breaking down large complex interfaces into clean, reusable blocks of code makes total sense to me now. Staring at the terminal for hours trying to squash annoying bugs is exhausting, but seeing that perfect UI render flawlessly makes it all worth it. Every line of code written feels like a step closer to becoming a proficient software developer. This is just the beginning of my engineering path, and I cannot wait to start building full-scale, interactive web applications very soon!'
    },
    {
      dp: image3,
      post: post3,
      Name: 'Sufiyan Sheikh',
      time: 'Yesterday',
      title: 'Iphone 🎨',
      content: 'As developers, we often forget that clean code is only half the battle; the visual design system matters just as much. Today I took a break from backend logic to focus heavily on modern interface layout elements like smooth transitions, proper padding, and subtle elevations. If a website layout feels cluttered or unintuitive, users will abandon it within seconds, no matter how fast the database runs. Clean typography and balanced whitespace can instantly elevate a basic side project into a premium, corporate-level digital product. Let me know in the comments below if you prefer minimal interfaces or vibrant aesthetics!'
    },
    {
      dp: image4,
      post: post4,
      Name: 'Hanzala Khan',
      time: '3 days ago',
      title: 'Chasing the joker 🌅',
      content: 'There is something absolutely magical about watching the sun dip below the horizon, painting the sky in deep shades of gold and amber. Whenever life gets overwhelming or the daily routine feels heavy, taking five minutes to quiet the mind and just watch the sunset brings immediate peace. It serves as a gentle daily reminder that no matter how chaotic or challenging your day was, it can still end beautifully. Nature has an effortless way of keeping us grounded if we just take a brief moment to stop and look around. Drop a comment if you are a fellow sunset lover!'
    }
  ]
  
  return (
    <div className="app-container">
      <h1 className="app-heading">SocialHu Posts</h1>
      <div className="feed-container">
        {postData.map((post, index) => (
          <Post 
            key={index}
            dp={post.dp}
            post={post.post} 
            name={post.Name}
            time={post.time}
            title={post.title}
            content={post.content}
          />
        ))}
      </div>
    </div>
  )
}

export default App
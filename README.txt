HOW TO ADD AN IMAGE
===================
1. Create a folder called "images" beside index.html.
2. Put your image inside it. Example: images/my-photo.jpg
3. Replace a placeholder box with this code:

   <img src="images/my-photo.jpg" alt="Zaid Abu Awwad">

For example, replace this:
   <div class="gallery-item large">YOUR PHOTO</div>

With this:
   <div class="gallery-item large">
     <img src="images/my-photo.jpg" alt="Zaid Abu Awwad">
   </div>

HOW TO ADD A VIDEO
==================
1. Create a folder called "videos" beside index.html.
2. Put your MP4 video inside it. Example: videos/game-demo.mp4
3. Replace the PROJECT DEMO VIDEO box with:

   <div class="gallery-item video-item">
     <video controls poster="images/video-cover.jpg">
       <source src="videos/game-demo.mp4" type="video/mp4">
       Your browser does not support the video tag.
     </video>
   </div>

HOW TO ADD A GITHUB LINK
========================
Find this line in index.html:
   <a class="project-link" href="#">GitHub link ↗</a>

Replace # with the real link. Example:
   <a class="project-link" href="https://github.com/YOUR-USERNAME/PROJECT-NAME" target="_blank">GitHub link ↗</a>

HOW TO UPDATE EMAIL AND SOCIAL LINKS
====================================
Search for YOUR-EMAIL@example.com in index.html and replace it.
Search for href="#" inside the contact section and replace # with each profile URL.

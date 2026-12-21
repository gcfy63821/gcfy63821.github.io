// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order. † denotes the corresponding author.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "news-started-my-ph-d-at-the-institute-for-interdisciplinary-information-sciences-iiis-tsinghua-university-tada",
          title: 'Started my Ph.D. at the Institute for Interdisciplinary Information Sciences (IIIS), Tsinghua University....',
          description: "",
          section: "News",},{id: "news-dex-x-is-accepted-to-corl-2026-check-out-the-paper-and-the-project-page-catok-is-accepted-to-neurips-2026-as-a-poster-check-out-the-project-page",
          title: 'Dex-X is accepted to CoRL 2026! Check out the paper and the project...',
          description: "",
          section: "News",},{id: "news-weave-uni-vlat-tooldex-and-egohsi3r-are-accepted-to-corl-2026-workshops-see-you-at-the-poster-session",
          title: 'WEAVE, Uni-VLaT, ToolDex, and EgoHSI3R are accepted to CoRL 2026 workshops! See you...',
          description: "",
          section: "News",},{id: "news-we-released-dexx-force-a-grasping-dataset-with-force-annotations-generated-using-dex-x-check-out-the-dataset",
          title: 'We released DexX-Force, a grasping dataset with force annotations generated using Dex-X. Check...',
          description: "",
          section: "News",},{id: "news-we-released-dexfly-making-it-easier-for-ai-agents-to-control-dexterous-hands-through-sparse-interaction-prompts-check-out-the-project-page-and-code",
          title: 'We released DexFly, making it easier for AI agents to control dexterous hands...',
          description: "",
          section: "News",},{id: "projects-path-planning-visualization-tool-with-franka-robot-controller",
          title: 'Path Planning Visualization Tool with Franka Robot Controller',
          description: "A path planning visualization tool with state-of-the-art planning algorithms for robot arm planning, with companion Franka joint position/impedance controller for receiving trajectories.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-typical-food-classification-using-alexnet-resnet-with-grad-cam",
          title: 'Typical Food Classification Using AlexNet, ResNet with Grad-CAM',
          description: "This project focuses on classifying images of 10 popular food categories using CNN models based on AlexNet and ResNet18, incorporating data augmentation techniques and cyclical learning rate.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%68%65%6E%72%71%32%32@%6D%61%69%6C%73.%74%73%69%6E%67%68%75%61.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gcfy63821", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=s3gyX7wAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/RuoquC6276", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

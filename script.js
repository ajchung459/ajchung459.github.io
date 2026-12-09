const header =
  document.querySelector('[data-header]');

const menuButton =
  document.querySelector('[data-menu-button]');

const navLinks =
  document.querySelector('[data-nav-links]');

const year =
  document.querySelector('[data-year]');


/* =========================================================
   FOOTER YEAR
========================================================= */

if (year) {
  year.textContent =
    new Date().getFullYear();
}


/* =========================================================
   HEADER
========================================================= */

function updateHeader() {

  header?.classList.toggle(
    'scrolled',
    window.scrollY > 12
  );

}

updateHeader();


window.addEventListener(
  'scroll',
  updateHeader,
  {
    passive: true
  }
);


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

menuButton?.addEventListener(
  'click',
  () => {

    const isOpen =
      navLinks?.classList.toggle(
        'open'
      );


    menuButton.setAttribute(
      'aria-expanded',
      String(Boolean(isOpen))
    );

  }
);


navLinks
  ?.querySelectorAll('a')
  .forEach((link) => {

    link.addEventListener(
      'click',
      () => {

        navLinks.classList.remove(
          'open'
        );


        menuButton?.setAttribute(
          'aria-expanded',
          'false'
        );

      }
    );

  });


/* =========================================================
   SCROLL REVEALS
========================================================= */

const revealItems =
  document.querySelectorAll(
    '.reveal'
  );


if (
  'IntersectionObserver' in window
) {

  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(
          (entry) => {

            if (!entry.isIntersecting) {
              return;
            }


            entry.target
              .classList
              .add('visible');


            observer.unobserve(
              entry.target
            );

          }
        );

      },
      {
        threshold: 0.1,
        rootMargin:
          '0px 0px -40px 0px'
      }
    );


  revealItems.forEach(
    (item) => {

      revealObserver.observe(item);

    }
  );

} else {

  revealItems.forEach(
    (item) => {

      item.classList.add(
        'visible'
      );

    }
  );

}


/* =========================================================
   CREATIVE COLLECTION DATA
========================================================= */

const collections = {

  editorial: {

    title:
      'Brochures + Editorial Design',

    description:
      'Publication layouts focused on hierarchy, pacing, typography, and clear visual communication.',

    items: [

      {
        type: 'image',

        src:
          'assets/images/brochure_1.png',

        alt:
          'Brochure design spread one',

        caption:
          'Brochure Design · 01'
      },


      {
        type: 'image',

        src:
          'assets/images/brochure_2.png',

        alt:
          'Brochure design spread two',

        caption:
          'Brochure Design · 02'
      }

    ]

  },


  game: {

    title:
      'Character Design + Animation',

    description:
      'Character exploration and animation created for collaborative work with Minerva Game Studio.',

    items: [

      {
        type: 'image',

        src:
          'assets/images/liz_1_gif.avif',

        alt:
          'Character design and concept artwork',

        caption:
          'Character Design'
      },


      {
        type: 'image',

        src:
          'assets/images/mummy_walk.gif',

        alt:
          'Animated mummy walk cycle',

        caption:
          'Mummy Walk Cycle'
      },


      {
        type: 'image',

        src:
          'assets/images/liz_2_gif.avif',

        alt:
          'Still image from a character animation',

        caption:
          'Character Animation Still'
      }

    ]

  },


  environments: {

    title:
      '3D Environments',

    description:
      'Environment modeling and worldbuilding across Rhinoceros 3D, Maya, and real-time graphics.',

    items: [

      {
        type: 'image',

        src:
          'assets/images/rhino_env.avif',

        alt:
          '3D environment modeled in Rhinoceros 3D',

        caption:
          'Rhinoceros 3D Environment'
      },


      {
        type: 'image',

        src:
          'assets/images/rhino_robot.avif',

        alt:
          'Second 3D environment project',

        caption:
          '3D Environment · 02'
      }

    ]

  },


  animation: {

    title:
      '3D Animation',

    description:
      'A 3D safety animation created in 2023, with attention to staging, movement, timing, and clear visual communication.',

    items: [

      {
        type: 'video',

        src:
          'assets/images/Safety Anim 2023.mp4',

        caption:
          'Safety Animation · 2023'
      }

    ]

  },


  compositing: {

    title:
      'Image Compositing',

    description:
      'Photoshop compositions exploring atmosphere, scale, color, and visual storytelling.',

    items: [

      {
        type: 'image',

        src:
          'assets/images/nature_collage_1.avif',

        alt:
          'Nature collage and image compositing study one',

        caption:
          'Nature Collage · 01'
      },


      {
        type: 'image',

        src:
          'assets/images/nature_collage_2.avif',

        alt:
          'Nature collage and image compositing study two',

        caption:
          'Nature Collage · 02'
      },


      {
        type: 'image',

        src:
          'assets/images/ps_hat.avif',

        alt:
          'Photoshop image compositing study',

        caption:
          'Photoshop Compositing Study'
      }

    ]

  }

};


/* =========================================================
   GALLERY ELEMENTS
========================================================= */

const galleryDialog =
  document.querySelector(
    '[data-gallery-dialog]'
  );


const galleryTitle =
  document.querySelector(
    '[data-gallery-title]'
  );


const galleryDescription =
  document.querySelector(
    '[data-gallery-description]'
  );


const galleryImage =
  document.querySelector(
    '[data-gallery-image]'
  );


const galleryVideo =
  document.querySelector(
    '[data-gallery-video]'
  );


const galleryCaption =
  document.querySelector(
    '[data-gallery-caption]'
  );


const galleryCounter =
  document.querySelector(
    '[data-gallery-counter]'
  );


const galleryThumbnails =
  document.querySelector(
    '[data-gallery-thumbnails]'
  );


const galleryClose =
  document.querySelector(
    '[data-gallery-close]'
  );


const galleryPrevious =
  document.querySelector(
    '[data-gallery-previous]'
  );


const galleryNext =
  document.querySelector(
    '[data-gallery-next]'
  );


let activeCollection = null;
let activeIndex = 0;


/* =========================================================
   RESET MAIN MEDIA
========================================================= */

function resetMainMedia() {

  if (galleryVideo) {

    galleryVideo.pause();

    galleryVideo.removeAttribute(
      'src'
    );

    galleryVideo.load();

    galleryVideo.hidden = true;

  }


  if (galleryImage) {

    galleryImage.removeAttribute(
      'src'
    );

    galleryImage.removeAttribute(
      'alt'
    );

    galleryImage.hidden = true;

  }

}


/* =========================================================
   RENDER THUMBNAILS
========================================================= */

function renderThumbnails() {

  if (
    !activeCollection ||
    !galleryThumbnails
  ) {
    return;
  }


  galleryThumbnails
    .replaceChildren();


  const hasMultipleItems =
    activeCollection
      .items
      .length > 1;


  galleryThumbnails.hidden =
    !hasMultipleItems;


  if (!hasMultipleItems) {
    return;
  }


  activeCollection
    .items
    .forEach(
      (item, index) => {

        const button =
          document.createElement(
            'button'
          );


        button.type =
          'button';


        button.className =
          'collection-thumbnail';


        button.setAttribute(
          'aria-label',
          `View ${item.caption}`
        );


        button.classList.toggle(
          'active',
          index === activeIndex
        );


        if (
          item.type === 'video'
        ) {

          const video =
            document.createElement(
              'video'
            );


          video.src =
            item.src;


          video.muted =
            true;


          video.preload =
            'metadata';


          video.setAttribute(
            'aria-hidden',
            'true'
          );


          button.append(
            video
          );


          const play =
            document.createElement(
              'span'
            );


          play.className =
            'thumbnail-play';


          play.textContent =
            '▶';


          play.setAttribute(
            'aria-hidden',
            'true'
          );


          button.append(
            play
          );

        } else {

          const image =
            document.createElement(
              'img'
            );


          image.src =
            item.src;


          image.alt =
            '';


          image.decoding =
            'async';


          button.append(
            image
          );

        }


        button.addEventListener(
          'click',
          () => {

            activeIndex =
              index;


            renderActiveItem();

          }
        );


        galleryThumbnails.append(
          button
        );

      }
    );

}


/* =========================================================
   UPDATE CONTROLS
========================================================= */

function updateCollectionControls() {

  if (!activeCollection) {
    return;
  }


  const hasMultipleItems =
    activeCollection
      .items
      .length > 1;


  if (galleryPrevious) {

    galleryPrevious.hidden =
      !hasMultipleItems;

  }


  if (galleryNext) {

    galleryNext.hidden =
      !hasMultipleItems;

  }


  galleryDialog
    ?.classList
    .toggle(
      'single-item',
      !hasMultipleItems
    );

}


/* =========================================================
   RENDER ACTIVE ITEM
========================================================= */

function renderActiveItem() {

  if (!activeCollection) {
    return;
  }


  const item =
    activeCollection
      .items[activeIndex];


  resetMainMedia();


  if (
    item.type === 'video'
  ) {

    if (galleryVideo) {

      galleryVideo.src =
        item.src;


      galleryVideo.hidden =
        false;


      galleryVideo
        .play()
        .catch(() => {

          /*
           * Autoplay may be blocked.
           * Controls remain available.
           */

        });

    }

  } else {

    if (galleryImage) {

      galleryImage.src =
        item.src;


      galleryImage.alt =
        item.alt ||
        item.caption;


      galleryImage.hidden =
        false;

    }

  }


  if (galleryCaption) {

    galleryCaption.textContent =
      item.caption;

  }


  if (galleryCounter) {

    galleryCounter.textContent =
      `${activeIndex + 1} / ${activeCollection.items.length}`;

  }


  renderThumbnails();

}


/* =========================================================
   OPEN COLLECTION
========================================================= */

function openCollection(
  collectionId
) {

  const collection =
    collections[
      collectionId
    ];


  if (
    !collection ||
    !galleryDialog
  ) {
    return;
  }


  activeCollection =
    collection;


  activeIndex =
    0;


  if (galleryTitle) {

    galleryTitle.textContent =
      collection.title;

  }


  if (galleryDescription) {

    galleryDescription.textContent =
      collection.description;

  }


  updateCollectionControls();

  renderActiveItem();

  galleryDialog.showModal();

}


/* =========================================================
   CLOSE COLLECTION
========================================================= */

function closeCollection() {

  resetMainMedia();


  galleryDialog?.close();


  galleryDialog
    ?.classList
    .remove(
      'single-item'
    );


  if (galleryPrevious) {

    galleryPrevious.hidden =
      false;

  }


  if (galleryNext) {

    galleryNext.hidden =
      false;

  }


  if (galleryThumbnails) {

    galleryThumbnails.hidden =
      false;

  }


  activeCollection =
    null;

}


/* =========================================================
   MOVE THROUGH COLLECTION
========================================================= */

function moveCollection(
  direction
) {

  if (!activeCollection) {
    return;
  }


  const count =
    activeCollection
      .items
      .length;


  activeIndex =
    (
      activeIndex +
      direction +
      count
    ) % count;


  renderActiveItem();

}


/* =========================================================
   COLLECTION EVENTS
========================================================= */

document
  .querySelectorAll(
    '[data-gallery-open]'
  )
  .forEach(
    (button) => {

      button.addEventListener(
        'click',
        () => {

          openCollection(
            button
              .dataset
              .galleryOpen
          );

        }
      );

    }
  );


galleryClose
  ?.addEventListener(
    'click',
    closeCollection
  );


galleryPrevious
  ?.addEventListener(
    'click',
    () =>
      moveCollection(-1)
  );


galleryNext
  ?.addEventListener(
    'click',
    () =>
      moveCollection(1)
  );


galleryDialog
  ?.addEventListener(
    'close',
    resetMainMedia
  );


galleryDialog
  ?.addEventListener(
    'click',
    (event) => {

      if (
        event.target ===
        galleryDialog
      ) {

        closeCollection();

      }

    }
  );


/* =========================================================
   KEYBOARD NAVIGATION
========================================================= */

document.addEventListener(
  'keydown',
  (event) => {

    if (
      !galleryDialog?.open
    ) {
      return;
    }


    if (
      event.key ===
      'ArrowLeft'
    ) {

      moveCollection(-1);

    }


    if (
      event.key ===
      'ArrowRight'
    ) {

      moveCollection(1);

    }


    if (
      event.key ===
      'Escape'
    ) {

      closeCollection();

    }

  }
);


/* =========================================================
   BROKEN PROJECT IMAGE FALLBACK
========================================================= */

function markBrokenImage(
  image
) {

  const container =
    image.closest(
      '.project-image, .portrait-frame'
    );


  container
    ?.classList
    .add(
      'image-missing'
    );


  image.hidden =
    true;

}


document
  .querySelectorAll(
    '.project-image img, .portrait-frame img'
  )
  .forEach(
    (image) => {

      image.addEventListener(
        'error',
        () =>
          markBrokenImage(
            image
          )
      );

    }
  );
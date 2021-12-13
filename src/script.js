import "./style.scss";

const panoContainer = document.querySelectorAll(".wp-block-bpgb-panorama");
Object.values(panoContainer).map((pano) => {
  const panoEl = document.getElementById(pano.id);
  const attributes = JSON.parse(panoEl.dataset.panorama);

  const {
    panoType,
    panoImage,
    panoVideo,
    width,
    height,
    autoRotate,
    rotateSpeed,
    hideControl,
    autoPlay,
    videoMute,
    videoLoop,
  } = attributes;

  //Video options
  if (panoType === "video") {
    const videoeSource = panoVideo?.id ? panoVideo.url : "";
    const panoramaVideo = new PANOLENS.VideoPanorama(videoeSource, {
      autoplay: autoPlay,
      loop: videoLoop,
      muted: videoMute,
    });

    const panoramaViewer = new PANOLENS.Viewer({
      container: panoEl,
      controlBar: hideControl,
    });
    panoramaViewer.add(panoramaVideo);
  } else {
    const imageSource = panoImage?.id ? panoImage.url : [];
    const panorama = new PANOLENS.ImagePanorama(imageSource);
    const viewer = new PANOLENS.Viewer({
      container: panoEl,
      autoRotate: autoRotate,
      autoRotateSpeed: rotateSpeed,
      controlBar: hideControl,
    });
    viewer.add(panorama);
  }
});

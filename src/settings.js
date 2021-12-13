import { __ } from "@wordpress/i18n";
import { useContext } from "@wordpress/element";
import {
  InspectorControls,
  MediaUpload,
  AlignmentToolbar,
  BlockControls,
} from "@wordpress/block-editor";
import {
  PanelBody,
  __experimentalUnitControl as UnitControl,
  SelectControl,
  PanelRow,
  TextControl,
  Dashicon,
  RangeControl,
  ToggleControl,
  Button,
  TabPanel,
} from "@wordpress/components";

// Components
import Title from "../../Components/Title";
import BColor from "../../Components/BColor";
import BtnGroup from "../../Components/BtnGroup";
import options from "./Const/options";
const { fontWeights, pxUnit, perUnit, emUnit, remUnit, generalStyleTabs } =
  options;

import icons from "./Const/icons";

const Settings = ({ attributes, setAttributes }) => {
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
    alignment,
  } = attributes;

  const onImageSelect = ({ id, url, alt, title }) =>
    setAttributes({ panoImage: { id, url, alt, title } });

  const onVideoSelect = ({ id, url, title }) =>
    setAttributes({ panoVideo: { id, url, title } });

  return (
    <>
      <InspectorControls>
        <PanelBody
          className="bPlPanelBody"
          title={__("Panorama Settings", "panorama-block")}
        >
          <PanelRow>
            <Title mt="0" mb={0}>
              {__("Panorama Type:", "panorama-block")}
            </Title>
            <SelectControl
              value={panoType}
              options={[
                { label: "Image", value: "image" },
                { label: "Video", value: "video" },
              ]}
              onChange={(val) => setAttributes({ panoType: val })}
            />
          </PanelRow>

          <Title>{__("Panorama Source:", "panorama-block")}</Title>
          <div className="editImageHolder">
            <div className="mediaControl">
              <MediaUpload
                allowedTypes={[panoType]}
                value={"video" === panoType ? panoVideo?.id : panoImage?.id}
                onSelect={"video" === panoType ? onVideoSelect : onImageSelect}
                render={({ open }) =>
                  ("video" === panoType && !panoVideo.url) ||
                  ("image" === panoType && !panoImage.url) ? (
                    <div className="btnControl">
                      <Button icon="upload" onClick={open}>
                        {__("Upload", "bplugins")}
                      </Button>
                    </div>
                  ) : (
                    <div className="btnControl">
                      <Button icon="controls-repeat" onClick={open}>
                        {__("Replace", "bplugins")}
                      </Button>
                      <Button
                        icon="exit"
                        onClick={() =>
                          "video" === panoType
                            ? setAttributes({ panoVideo: {} })
                            : setAttributes({ panoImage: {} })
                        }
                        className="btnRed"
                      >
                        {__("Remove", "bplugins")}
                      </Button>
                    </div>
                  )
                }
              />
            </div>
            {"video" === panoType ? (
              <video src={panoVideo?.url} controls />
            ) : (
              <img
                src={panoImage?.url}
                alt={panoImage?.alt || panoImage?.title}
              />
            )}
          </div>

          <PanelRow>
            <UnitControl
              className="mt20"
              label={__("Width:", "panorama-block")}
              labelPosition="left"
              value={width}
              onChange={(val) => setAttributes({ width: val })}
              units={[pxUnit, perUnit]}
            />
          </PanelRow>
          <PanelRow>
            <UnitControl
              className="mt20"
              label={__("height:", "panorama-block")}
              labelPosition="left"
              value={height}
              onChange={(val) => setAttributes({ height: val })}
              units={[pxUnit, perUnit]}
            />
          </PanelRow>
          {/* Video Option */}
          {"video" === panoType && (
            <>
              <PanelRow className="mt20">
                <ToggleControl
                  label="Auto Play"
                  checked={autoPlay}
                  onChange={(val) => setAttributes({ autoPlay: val })}
                />
              </PanelRow>
              <PanelRow className="mt20">
                <ToggleControl
                  label="Video Mute"
                  checked={videoMute}
                  onChange={(val) => setAttributes({ videoMute: val })}
                />
              </PanelRow>
              <PanelRow className="mt20">
                <ToggleControl
                  label="Video Loop"
                  checked={videoLoop}
                  onChange={(val) => setAttributes({ videoLoop: val })}
                />
              </PanelRow>
            </>
          )}
          {/* End Video Option */}
          {"image" === panoType && (
            <>
              <PanelRow className="mt20">
                <ToggleControl
                  label="Auto Rotate"
                  checked={autoRotate}
                  onChange={(val) => setAttributes({ autoRotate: val })}
                />
              </PanelRow>
              {true === autoRotate && (
                <>
                  <Title>{__("Auto Rotate Speed:", "panorama-block")}</Title>
                  <RangeControl
                    value={rotateSpeed}
                    onChange={(val) => setAttributes({ rotateSpeed: val })}
                    min={-100}
                    max={100}
                    step={1}
                  />
                </>
              )}

              <PanelRow className="mt20">
                <ToggleControl
                  label="Hide Control"
                  checked={hideControl}
                  onChange={(val) => setAttributes({ hideControl: val })}
                />
              </PanelRow>
            </>
          )}
        </PanelBody>
      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          value={alignment}
          onChange={(val) => setAttributes({ alignment: val })}
          describedBy={__("Panorama Alignment")}
          alignmentControls={[
            {
              title: __("Panorama in left", "panorama-block"),
              align: "left",
              icon: "align-left",
            },
            {
              title: __("Panorama in center", "panorama-block"),
              align: "center",
              icon: "align-center",
            },
            {
              title: __("Panorama in right", "panorama-block"),
              align: "right",
              icon: "align-right",
            },
          ]}
        />
      </BlockControls>
    </>
  );
};
export default Settings;

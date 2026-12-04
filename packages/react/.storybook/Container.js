import React, { Component } from 'react';
import '../src/styles.scss';
// Storybook-only styles for the MapCard examples. These must not be part of src/styles.scss,
// otherwise they are published and compiled into every consumer's CSS.
// mapbox-gl.css is loaded from the local package so no external host is requested.
import 'mapbox-gl/dist/mapbox-gl.css';
import '../src/components/MapCard/storyFiles/drag-panel.scss';
import '../src/components/MapCard/storyFiles/mapbox-example.scss';
import '../src/components/MapCard/storyFiles/open-layers-example.scss';
import './story-styles.scss';
import './welcome-story.scss';
export default class Container extends Component {
  render() {
    const { story } = this.props;

    return <div className="storybook-container">{story()}</div>;
  }
}

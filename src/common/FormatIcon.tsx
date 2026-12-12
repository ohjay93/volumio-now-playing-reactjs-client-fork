import React from 'react';
import classNames from 'classnames';
import { useAppContext } from '../contexts/AppContextProvider';
import './FormatIcon.scss';

export interface FormatIconProps {
  // Icon URL as given by `getFormatIcon()` (served by Volumio)
  src: string;
  // 'mono': draw the icon in one colour (CSS var `--format-icon-mono-color` on an ancestor or on `className`)
  iconStyle?: 'original' | 'mono';
  className?: string;
}

/**
 * The format icon on its own.
 *
 * 'original' is a plain <img>. 'mono' uses the icon as a CSS mask over a coloured box. A mask image
 * must be same-origin or CORS-enabled, and Volumio serves the icons without CORS headers, so for
 * 'mono' the icon is fetched through the plugin's own `/format-icon/:file` route. The <img> stays
 * inside, invisible, so the box takes the icon's own width for any height.
 */
function FormatIcon(props: FormatIconProps) {
  const { pluginInfo } = useAppContext();
  const { src, iconStyle = 'original', className } = props;
  const file = src.split('/').pop();
  const appUrl = pluginInfo?.appUrl;

  if (iconStyle === 'mono' && appUrl && file) {
    const maskUrl = `url("${appUrl}/format-icon/${encodeURIComponent(file)}")`;
    return (
      <span
        className={classNames('FormatIcon', 'FormatIcon--mono', className)}
        style={{ WebkitMaskImage: maskUrl, maskImage: maskUrl }}>
        <img src={src} alt="" />
      </span>
    );
  }

  return <img src={src} className={classNames('FormatIcon', className)} alt="" />;
}

export default FormatIcon;

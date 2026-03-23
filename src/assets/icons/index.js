// src/assets/icons/index.js

// ==================== ICON EXPORTS ====================

// Social Media Icons
export { default as InstagramIcon } from './social/instagram.svg';
export { default as FacebookIcon } from './social/facebook.svg';
export { default as TwitterIcon } from './social/twitter.svg';
export { default as LinkedInIcon } from './social/linkedin.svg';
export { default as PinterestIcon } from './social/pinterest.svg';
export { default as YouTubeIcon } from './social/youtube.svg';
export { default as WhatsAppIcon } from './social/whatsapp.svg';

// Photography Icons
export { default as CameraIcon } from './photography/camera.svg';
export { default as LensIcon } from './photography/lens.svg';
export { default as FlashIcon } from './photography/flash.svg';
export { default as TripodIcon } from './photography/tripod.svg';
export { default as DroneIcon } from './photography/drone.svg';
export { default as StudioIcon } from './photography/studio.svg';

// UI Icons
export { default as MenuIcon } from './ui/menu.svg';
export { default as CloseIcon } from './ui/close.svg';
export { default as SearchIcon } from './ui/search.svg';
export { default as HeartIcon } from './ui/heart.svg';
export { default as StarIcon } from './ui/star.svg';
export { default as ShareIcon } from './ui/share.svg';
export { default as DownloadIcon } from './ui/download.svg';
export { default as ZoomIcon } from './ui/zoom.svg';
export { default as ArrowUpIcon } from './ui/arrow-up.svg';
export { default as ArrowDownIcon } from './ui/arrow-down.svg';
export { default as ArrowLeftIcon } from './ui/arrow-left.svg';
export { default as ArrowRightIcon } from './ui/arrow-right.svg';
export { default as ChevronUpIcon } from './ui/chevron-up.svg';
export { default as ChevronDownIcon } from './ui/chevron-down.svg';
export { default as ChevronLeftIcon } from './ui/chevron-left.svg';
export { default as ChevronRightIcon } from './ui/chevron-right.svg';
export { default as CheckIcon } from './ui/check.svg';
export { default as XIcon } from './ui/x.svg';
export { default as PlusIcon } from './ui/plus.svg';
export { default as MinusIcon } from './ui/minus.svg';
export { default as CalendarIcon } from './ui/calendar.svg';
export { default as ClockIcon } from './ui/clock.svg';
export { default as LocationIcon } from './ui/location.svg';
export { default as PhoneIcon } from './ui/phone.svg';
export { default as EmailIcon } from './ui/email.svg';
export { default as MessageIcon } from './ui/message.svg';
export { default as SendIcon } from './ui/send.svg';

// Category Icons
export { default as WeddingIcon } from './categories/wedding.svg';
export { default as PortraitIcon } from './categories/portrait.svg';
export { default as NatureIcon } from './categories/nature.svg';
export { default as StreetIcon } from './categories/street.svg';
export { default as EventsIcon } from './categories/events.svg';
export { default as TravelIcon } from './categories/travel.svg';
export { default as CommercialIcon } from './categories/commercial.svg';

// Service Icons
export { default as PhotographyIcon } from './services/photography.svg';
export { default as VideographyIcon } from './services/videography.svg';
export { default as EditingIcon } from './services/editing.svg';
export { default as PrintingIcon } from './services/printing.svg';
export { default as AlbumIcon } from './services/album.svg';
export { default as DroneServiceIcon } from './services/drone.svg';

// ==================== ICON COMPONENTS ====================

import React from 'react';

export const IconWrapper = ({ icon: Icon, size = 24, className = '', ...props }) => {
  if (!Icon) return null;
  return (
    <img
      src={Icon}
      alt="icon"
      className={`inline-block ${className}`}
      style={{ width: size, height: size }}
      {...props}
    />
  );
};

// React component versions of icons (using Lucide React or custom)
export const createIconComponent = (IconPath) => {
  return ({ size = 24, className = '', ...props }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path d={IconPath} fill="currentColor" />
    </svg>
  );
};

// ==================== ICON MAP ====================

export const ICON_MAP = {
  // Social
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  twitter: TwitterIcon,
  linkedin: LinkedInIcon,
  pinterest: PinterestIcon,
  youtube: YouTubeIcon,
  whatsapp: WhatsAppIcon,
  
  // Photography
  camera: CameraIcon,
  lens: LensIcon,
  flash: FlashIcon,
  tripod: TripodIcon,
  drone: DroneIcon,
  studio: StudioIcon,
  
  // UI
  menu: MenuIcon,
  close: CloseIcon,
  search: SearchIcon,
  heart: HeartIcon,
  star: StarIcon,
  share: ShareIcon,
  download: DownloadIcon,
  zoom: ZoomIcon,
  arrowUp: ArrowUpIcon,
  arrowDown: ArrowDownIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  chevronUp: ChevronUpIcon,
  chevronDown: ChevronDownIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  check: CheckIcon,
  x: XIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  location: LocationIcon,
  phone: PhoneIcon,
  email: EmailIcon,
  message: MessageIcon,
  send: SendIcon,
  
  // Categories
  wedding: WeddingIcon,
  portrait: PortraitIcon,
  nature: NatureIcon,
  street: StreetIcon,
  events: EventsIcon,
  travel: TravelIcon,
  commercial: CommercialIcon,
  
  // Services
  photography: PhotographyIcon,
  videography: VideographyIcon,
  editing: EditingIcon,
  printing: PrintingIcon,
  album: AlbumIcon,
  droneService: DroneServiceIcon,
};

export const getIcon = (name) => ICON_MAP[name];

export default ICON_MAP;
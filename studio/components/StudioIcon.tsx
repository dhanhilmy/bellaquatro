import logoIcon from './logo-icon.png'

// Workspace icon shown next to "Bellaquattro" in the navbar: the designer's "ttr" mark on olive,
// cropped from "Logo Icon.png". The browser tab icons live in studio/static.
export function StudioIcon() {
  return <img src={logoIcon} alt="" width={24} height={24} style={{display: 'block', width: '1em', height: '1em', borderRadius: 4}} />
}

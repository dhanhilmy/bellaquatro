import styled, {css} from 'styled-components'

// Light dashboard after the CMS prototype (Bella_Quattro_CMS_Design_Assets), using the website tokens.
// The rest of the Studio stays olive; @sanity/ui is olive in both schemes with our theme, so this
// page styles itself. Small text keeps at least 4.5:1 contrast on white.
export const c = {
  paper: '#f7f6f2',
  white: '#ffffff',
  line: '#e8e4dc',
  lineSoft: '#efede8',
  olive: '#313325',
  oliveDeep: '#25291f',
  ink: '#1d1d1b',
  muted: '#6b6b66', // 5.1:1 on white, 4.8:1 on paper
  gold: '#c79c6e',
  goldText: '#8f6438', // 5.2:1 on white
  pillBg: '#f3e8da',
  pillText: '#7a5530',
}

const phone = '@media (max-width: 460px)'
const tablet = '@media (max-width: 800px)'

export const Page = styled.div`
  height: 100%;
  overflow: auto;
  background: ${c.paper};
  color: ${c.ink};
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
`

export const Content = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 32px 48px;
  ${tablet} {
    padding: 24px 16px 40px;
  }
`

export const Eyebrow = styled.div<{$light?: boolean}>`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${(p) => (p.$light ? c.gold : c.goldText)};
`

export const TitleLine = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  ${phone} {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
`

export const H1 = styled.h1`
  margin: 8px 0 6px;
  font-size: 34px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${c.olive};
  ${tablet} {
    font-size: 28px;
  }
`

export const Sub = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: ${c.muted};
`

export const Hero = styled.section<{$image?: string}>`
  position: relative;
  overflow: hidden;
  margin: 24px 0 20px;
  min-height: 170px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  background-color: ${c.olive};
  background-image: linear-gradient(
      90deg,
      ${c.oliveDeep} 0%,
      rgba(37, 41, 31, 0.88) 45%,
      rgba(37, 41, 31, 0.2) 100%
    )
    ${(p) => (p.$image ? `, url("${p.$image}")` : '')};
  background-size: cover;
  background-position: center;
  color: ${c.white};
  ${phone} {
    padding: 22px 20px;
    background-image: linear-gradient(rgba(37, 41, 31, 0.9), rgba(37, 41, 31, 0.9))
      ${(p) => (p.$image ? `, url("${p.$image}")` : '')};
  }
`

export const HeroText = styled.div`
  position: relative;
  max-width: 620px;
  h2 {
    margin: 10px 0 8px;
    font-size: 28px;
    line-height: 1.2;
    font-weight: 700;
    ${tablet} {
      font-size: 24px;
    }
  }
  p {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: #e4dfd4;
  }
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  margin-top: 18px;
  font-size: 12px;
  color: #e4dfd4;
`

export const GoldButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 16px;
  background: ${c.gold};
  color: ${c.ink};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.15s;
  &:hover {
    background: #d1a97c;
  }
  svg {
    font-size: 17px;
  }
`

export const Badge = styled.span`
  padding: 4px 8px;
  background: ${c.pillBg};
  color: ${c.pillText};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`

export const Stats = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
  ${tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${phone} {
    gap: 8px;
  }
`

const statBox = css`
  display: block;
  min-height: 112px;
  padding: 18px;
  background: ${c.white};
  border: 1px solid ${c.line};
  color: inherit;
  text-decoration: none;
  ${phone} {
    padding: 14px;
  }
`

export const StatBox = styled.div`
  ${statBox}
`

export const StatLink = styled.a`
  ${statBox}
  transition: border-color 0.15s, box-shadow 0.15s;
  &:hover {
    border-color: ${c.gold};
    box-shadow: 0 2px 10px rgba(49, 51, 37, 0.08);
  }
`

export const StatHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${c.muted};
  svg {
    flex-shrink: 0;
    font-size: 20px;
    color: ${c.gold};
  }
`

export const StatNum = styled.div`
  margin: 10px 0 4px;
  font-size: 32px;
  line-height: 1.1;
  font-weight: 700;
  color: ${c.olive};
`

export const StatFoot = styled.div`
  font-size: 12px;
  color: ${c.muted};
`

export const Panels = styled.section`
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  gap: 16px;
  ${tablet} {
    grid-template-columns: 1fr;
  }
`

export const Panel = styled.div`
  min-width: 0;
  padding: 20px;
  background: ${c.white};
  border: 1px solid ${c.line};
  h3 {
    margin: 0 0 4px;
    font-size: 20px;
    font-weight: 700;
    color: ${c.olive};
  }
  ${phone} {
    padding: 16px;
  }
`

export const PanelHead = styled.div`
  margin-bottom: 12px;
`

const rowBase = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid ${c.lineSoft};
  color: inherit;
  text-decoration: none;
  min-width: 0;
  &:hover strong {
    color: ${c.goldText};
  }
`

export const Row = styled.a`
  ${rowBase}
`

export const Thumb = styled.div<{$src?: string}>`
  width: 54px;
  height: 48px;
  flex-shrink: 0;
  background: ${(p) => (p.$src ? `center / cover no-repeat url("${p.$src}")` : 'linear-gradient(135deg, #c7b59e, #6d715d)')};
`

export const Dot = styled.div`
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #efeee7;
  color: #4f5a44;
  font-size: 17px;
`

export const RowText = styled.div`
  min-width: 0;
  flex: 1;
  strong {
    display: block;
    margin-top: 3px;
    font-size: 15px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color 0.15s;
  }
`

export const Meta = styled.div`
  margin-top: 4px;
  font-size: 12px;
  color: ${c.muted};
`

export const Empty = styled.div`
  padding: 28px 12px;
  border-top: 1px solid ${c.lineSoft};
  text-align: center;
  font-size: 13px;
  color: ${c.muted};
`

export const Notice = styled.div<{$error?: boolean}>`
  margin-bottom: 20px;
  padding: 16px 18px;
  background: ${(p) => (p.$error ? '#fbeaea' : c.white)};
  border: 1px solid ${(p) => (p.$error ? '#e8c4c4' : c.line)};
  color: ${(p) => (p.$error ? '#8a2b2b' : c.muted)};
  font-size: 13px;
`

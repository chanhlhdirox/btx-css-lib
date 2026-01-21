// @ts-ignore
import React from 'react';

const multipliers = [0, 0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];
const variants = [100, 100, 100, 100, 100, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const baseUnit = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--up-spacing-base-unit'));

function SpacerBox({ multiplier, index }) {
  const size = Math.floor(multiplier * baseUnit);

  return (
    <div className='up-margin-1' style={{
      backgroundColor: `var(--up-brand-1-${variants[index]})`,
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',

    }}>
      <p className='btx-paragraph-S' style={{
        color: '#FFF',
        fontSize: index > 5 ? '12px' : `${Math.floor(12 / (5 - index))}px`
      }}>{ size }</p>
    </div>
  )
}

export function SpacersPresentation() {
    return (
      <>
        <div style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            padding: '16px',
            border: '1px dashed #7B61FF',
            borderRadius: '5px'
        }}>
            {
                multipliers.map((multiplier, index) =>
                  (<SpacerBox multiplier={multiplier} index={index} key={index}/>)
                )
            }
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          padding: '16px',
        }}>
          {
            multipliers.map((multiplier, index) => {
              return (
                <div className="up-margin-bottom-6" style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center'
                }}>
                  <div style={{ width: '160px', display: 'flex', flexDirection: 'column' }}>
                    <div className="btx-paragraph-L btx-paragraph-bold">{multiplier * baseUnit}px</div>
                    <div className="btx-paragraph-S">Spacer-{multiplier}</div>
                  </div>
                  <SpacerBox multiplier={multiplier} index={index} key={index}/>
                </div>
              )
            })
          }
        </div>
      </>
    )
}

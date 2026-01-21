// @ts-ignore
import React from 'react';

function ColorPresenter({ name, variable }) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(variable);
  return (
    <div style={{
      width: "240px",
      height: "245px",
      background: "#FFFFFF",
      boxShadow: "0px 24px 48px rgba(0, 0, 0, 0.04), 0px 12px 24px rgba(0, 0, 0, 0.0380166), 0px 8px 16px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.02), 0px 2px 8px rgba(0, 0, 0, 0.04), 0px 2px 4px rgba(0, 0, 0, 0.0214553), 0px 2px 2px rgba(0, 0, 0, 0.02), 0px 2px 2px rgba(0, 0, 0, 0.02)",
      borderRadius: "8px"}}>
      <div style={{
        height: "120px",
        width: "100%",
        backgroundColor: `var(${variable})`,
        borderRadius: "8px 8px 0px 0px"
      }}>

      </div>
      <div className="up-padding-6">
        <div className="up-margin-bottom-2 btx-paragraph-L">{name}</div>
        <div className="btx-paragraph-S" style={{ display: "flex", flexDirection: "row" }}>
          <div style={{ width: "80px"}}>HEX</div>
          <span style={{ flex: 1}}>{hex}</span>
        </div>
        <div className="btx-paragraph-S" style={{ display: "flex", flexDirection: "row" }}>
          <div style={{ width: "80px"}}>Variable</div>
          <span style={{ flex: 1}}><b>{variable}</b></span>
        </div>
      </div>
    </div>
  )
}

export type ColorDetails = { name: string; variable: string};

export function BrandColorPalette({colors }: { colors: ColorDetails[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
      {
        colors.map(({name, variable}) => (
          <div className="up-margin-right-12 up-margin-bottom-12">
            <ColorPresenter name={name} variable={variable}></ColorPresenter>
          </div>)
        )
      }
    </div>
  )
}

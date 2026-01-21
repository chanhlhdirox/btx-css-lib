// @ts-ignore
import React from 'react';

const spans = Array.from({length: 12}, (_, i) => i + 1)

const cardStyling = {
    border: '1px solid darkgray',
    background: 'lightblue',
    borderRadius: '3px',
    padding: '4px',
    fontSize: '10px'
}

const sectionStyling = {
    padding: '16px',
    border: '1px dashed #7B61FF',
    borderRadius: '5px',
    marginBottom: '24px'
}

function GridCard({ span }) {
    return (
        <>
            <div className={`btx-col-${span}`} style={cardStyling}>
                Span {span}
            </div>
            <div className={`btx-col-${12 - span}`}></div>
        </>
    )
}

export function GridPresentation() {
    return (
        <>
            <div style={sectionStyling}>
                <div className='btx-layout'>
                    {
                        spans.map((span) =>
                            (<GridCard span={span} key={span}/>)
                        )
                    }
                </div>
            </div>
            <div style={sectionStyling}>
                <div className="btx-layout">
                    <div className="btx-cards-container btx-col-md-12 btx-col-8">
                        <div className="btx-col-md-12 btx-col-8" style={cardStyling}>
                            Vestibulum turpis risus, efficitur quis vehicula nec, pellentesque dapibus sem. Quisque ac
                            dapibus turpis. Vestibulum luctus feugiat ante vel lacinia. Vestibulum lacinia sem a neque
                            facilisis, vitae semper nunc mattis. Nunc ut nisi rhoncus, mollis ex a, sollicitudin augue.
                            Mauris velit est, dictum at ante eget, semper consectetur leo. Integer tempor eros nibh, euismod
                            porta risus laoreet et. Duis augue odio, consequat non viverra at, laoreet vitae ipsum.
                            Pellentesque ac metus tristique, blandit massa non, pharetra erat. Etiam at scelerisque metus.
                            Praesent in rutrum metus. Quisque viverra sem viverra cursus dignissim. Curabitur varius lacus
                            magna, ut eleifend dolor lobortis id. In malesuada pulvinar orci id sagittis. Maecenas et
                            scelerisque sem.
                        </div>
                        <div className="btx-col-md-6 btx-col-4" style={cardStyling}>
                            Curabitur sollicitudin turpis eget leo elementum, vel finibus turpis interdum. In hac habitasse
                            platea dictumst. Nunc sapien dolor, vestibulum vitae tincidunt sit amet, consectetur id sem.
                            Nullam sed sem imperdiet, venenatis nisl vitae, pharetra lorem. Donec magna est, interdum vitae
                            felis eu, mollis pellentesque dolor. Mauris sollicitudin, urna non vulputate sagittis, nunc elit
                            varius diam, quis sollicitudin purus tortor quis ex. Vivamus bibendum, ante id porta blandit,
                            enim justo dictum ipsum, vitae rutrum urna odio non nisi. Donec mattis nec augue vitae interdum.
                            In tortor justo, luctus non sagittis at, maximus vel erat.
                        </div>
                        <div className="btx-col-md-6 btx-col-4" style={cardStyling}>
                            Vivamus bibendum, ante id porta blandit,
                            enim justo dictum ipsum, vitae rutrum urna odio non nisi. Donec mattis nec augue vitae interdum.
                            Curabitur sollicitudin turpis eget leo elementum, vel finibus turpis interdum. In hac habitasse
                            platea dictumst. Nunc sapien dolor, vestibulum vitae tincidunt sit amet, consectetur id sem.
                        </div>
                    </div>
                    <div className="btx-cards-container btx-col-md-12 btx-col-4">
                        <div className="btx-col-md-6 btx-col-4" style={cardStyling}>
                            Nullam sed sem imperdiet, venenatis nisl vitae, pharetra lorem. Donec magna est, interdum vitae
                            felis eu, mollis pellentesque dolor. Mauris sollicitudin, urna non vulputate sagittis, nunc elit
                            varius diam, quis sollicitudin purus tortor quis ex. Vivamus bibendum, ante id porta blandit,
                            enim justo dictum ipsum, vitae rutrum urna odio non nisi. Donec mattis nec augue vitae interdum.
                            In tortor justo, luctus non sagittis at, maximus vel erat.
                        </div>
                        <div className="btx-col-md-6 btx-col-4" style={cardStyling}>
                            Curabitur sollicitudin turpis eget leo elementum, vel finibus turpis interdum. In hac habitasse
                            platea dictumst. Nunc sapien dolor, vestibulum vitae tincidunt sit amet, consectetur id sem.
                            Nullam sed sem imperdiet, venenatis nisl vitae, pharetra lorem. Donec magna est, interdum vitae
                            felis eu, mollis pellentesque dolor. Mauris sollicitudin, urna non vulputate sagittis, nunc elit
                            varius diam, quis sollicitudin purus tortor quis ex.
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

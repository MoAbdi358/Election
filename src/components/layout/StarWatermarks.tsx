export function StarWatermarks() {
  return (
    <>
      <span
        className="material-symbols-outlined star-watermark filled-icon"
        style={{
          top: '10%',
          left: '5%',
          fontSize: '200px',
          transform: 'rotate(-15deg)',
        }}
      >
        star
      </span>
      <span
        className="material-symbols-outlined star-watermark filled-icon"
        style={{
          bottom: '20%',
          right: '10%',
          fontSize: '300px',
          transform: 'rotate(10deg)',
        }}
      >
        star
      </span>
      <span
        className="material-symbols-outlined star-watermark filled-icon"
        style={{
          top: '40%',
          right: '40%',
          fontSize: '150px',
          opacity: 0.01,
        }}
      >
        star
      </span>
    </>
  )
}

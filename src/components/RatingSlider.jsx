export default function RatingSlider({ value, setValue }) {
    return (
      <div>
        <input
          type="range"
          min="-3"
          max="3"
          step="1"
          value={value}
          onChange={(e) => setValue(parseInt(e.target.value))}
        />
        <h2>{value}</h2>
      </div>
    )
  }
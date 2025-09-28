//import FiveStars from '../icons/star-svgrepo-com5.svg';

function RatingStars({ rating }) {
  const roudedRating = Math.round(rating);
  const roudedRatingToPercentage = roudedRating * 10 + "%";

  return (
    <div>
      <div className="rating-stars rating-stars--mask">
        <div
          className="rating-stars rating-stars--bar"
          style={{ width: roudedRatingToPercentage }}
        ></div>
      </div>
    </div>
  );
}

export default RatingStars;

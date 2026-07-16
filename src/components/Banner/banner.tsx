import '../../App.css';

type BannerProps = {
  Name: string;
};

export const Banner = ({ Name }: BannerProps) => {
  return (
<section className="breadcrumb-main animated-banner">
  <div className="breadcrumb-outer">
    <div className="container">
      <div className="breadcrumb-content text-center pt-14 pb-2">
        <h5 className="theme mb-0">Creativeshowz</h5>
        <h1 className="mb-0 white">{Name}</h1>
      </div>
    </div>
  </div>
  <div className="bread-overlay" />
</section> )
}

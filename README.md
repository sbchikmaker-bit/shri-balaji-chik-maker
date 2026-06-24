<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shri Balaji Chik Maker - B2C Store</title>
    
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">

    <style>
        body {
            background-color: #f7f9fb;
            font-family: 'Poppins', sans-serif;
            margin: 0;
            padding: 0;
        }

        /* Hero Banner for B2C */
        .b2c-hero {
            background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('hero-bamboo.jpg') no-repeat center center/cover;
            height: 220px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: white;
            text-align: center;
            padding: 0 20px;
        }

        .b2c-hero h1 { font-size: 22px; margin-bottom: 5px; font-weight: 600; }
        .b2c-hero p { font-size: 13px; opacity: 0.9; }

        /* Store Categories & Grid */
        .store-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }

        .section-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 15px;
        }

        /* 2-Column Responsive Grid for Mobile App Feel */
        .product-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }

        .product-card {
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0,0,0,0.04);
            border: 1px solid #eef2f5;
            display: flex;
            flex-direction: column;
            position: relative;
        }

        .product-img-box {
            width: 100%;
            height: 140px;
            background-color: #eaeaea;
            position: relative;
        }

        .product-img-box img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .heart-badge {
            position: absolute;
            top: 10px;
            right: 10px;
            background: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            color: #ff4757;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .product-info {
            padding: 12px;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }

        .prod-name {
            font-size: 14px;
            font-weight: 600;
            color: #222;
            margin-bottom: 4px;
            line-height: 1.3;
        }

        .prod-rating {
            font-size: 11px;
            color: #ffa502;
            margin-bottom: 8px;
        }
        .prod-rating span { color: #777; margin-left: 3px; }

        .price-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: auto;
        }

        .prod-price {
            font-size: 16px;
            font-weight: 700;
            color: #2e7d32;
        }
        .prod-price span { font-size: 11px; color: #666; font-weight: 400; }

        .buy-icon-btn {
            background-color: #8c5a3c;
            color: white;
            border: none;
            width: 32px;
            height: 32px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 0.2s;
        }

        .buy-icon-btn:hover { background-color: #2e7d32; }

        @media (max-width: 480px) {
            .product-img-box { height: 120px; }
            .b2c-hero h1 { font-size: 18px; }
        }
    </style>
</head>
<body>

    <!-- NAVBAR WITH LOGO AND ICON ONLY FOR MOBILE APP FEEL -->
    <nav class="navbar" style="padding: 15px 20px;">
        <div class="logo" style="font-size: 18px; font-weight:700; color:#1b7339;">Shri Balaji Chik Maker</div>
        <div class="cart-icon" style="font-size: 20px; color:#333; position:relative; cursor:pointer;">
            <i class="fa-solid fa-bag-shopping"></i>
        </div>
    </nav>

    <!-- HERO BANNER -->
    <div class="b2c-hero">
        <h1>Premium Bamboo Collection</h1>
        <p>Beautiful Handcrafted Blinds & Huts For Modern Homes</p>
    </div>

    <!-- MAIN B2C SHOPPING CONTAINER -->
    <div class="store-container">
        <h2 class="section-title">Popular Products</h2>
        
        <div class="product-grid">
            
            <!-- Item 1: Bamboo Roll-Up Blind -->
            <div class="product-card">
                <div class="product-img-box">
                    <img src="bamboo-blind.jpg" alt="Bamboo Blind">
                    <div class="heart-badge"><i class="fa-solid fa-heart"></i></div>
                </div>
                <div class="product-info">
                    <div class="prod-name">Premium Roll-Up Blind (Chik)</div>
                    <div class="prod-rating"><i class="fa-solid fa-star"></i> 4.8 <span>(156)</span></div>
                    <div class="price-row">
                        <div class="prod-price">₹45 <span>/ sq.ft</span></div>
                        <!-- Redirects to the product detail page we created -->
                        <a href="product-detail.html" class="buy-icon-btn">
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Item 2: Luxury Bamboo Hut -->
            <div class="product-card">
                <div class="product-img-box">
                    <img src="bamboo-hut.jpg" alt="Bamboo Hut">
                    <div class="heart-badge"><i class="fa-regular fa-heart"></i></div>
                </div>
                <div class="product-info">
                    <div class="prod-name">Customized Designer Bamboo Hut</div>
                    <div class="prod-rating"><i class="fa-solid fa-star"></i> 4.9 <span>(84)</span></div>
                    <div class="price-row">
                        <div class="prod-price">₹180 <span>/ sq.ft</span></div>
                        <a href="product-detail.html" class="buy-icon-btn">
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Item 3: Jafri Fencing -->
            <div class="product-card">
                <div class="product-img-box">
                    <img src="jafri.jpg" alt="Jafri Fencing">
                    <div class="heart-badge"><i class="fa-regular fa-heart"></i></div>
                </div>
                <div class="product-info">
                    <div class="prod-name">Traditional Jafri Fencing Split</div>
                    <div class="prod-rating"><i class="fa-solid fa-star"></i> 4.6 <span>(42)</span></div>
                    <div class="price-row">
                        <div class="prod-price">₹35 <span>/ sq.ft</span></div>
                        <a href="product-detail.html" class="buy-icon-btn">
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Item 4: Decorative Bamboo Craft -->
            <div class="product-card">
                <div class="product-img-box">
                    <img src="bamboo-craft.jpg" alt="Bamboo Craft">
                    <div class="heart-badge"><i class="fa-solid fa-heart"></i></div>
                </div>
                <div class="product-info">
                    <div class="prod-name">Waterproof Green Outdoor Chik</div>
                    <div class="prod-rating"><i class="fa-solid fa-star"></i> 4.7 <span>(91)</span></div>
                    <div class="price-row">
                        <div class="prod-price">₹55 <span>/ sq.ft</span></div>
                        <a href="product-detail.html" class="buy-icon-btn">
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>

        </div>
    </div>

</body>
</html>

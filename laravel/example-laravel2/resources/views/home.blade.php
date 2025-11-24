    <!DOCTYPE html>
    <html lang="en">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="{{ asset('CSS/style.css') }}">
        <title>About - Sustainable Blue Economy Network Portal</title>
    </head>

    <body>
        <!-- Header -->
        <header>
            <img src="{{ asset('Images/blue-network-logo.png') }}" class="logo">
            <nav>
                <ul>
                    <li><a href="{{ url('/') }}">Home</a></li>
                    <li><a href="{{ url('/about') }}" class="active">About</a></li>
                    <li><a href="{{ url('/directory') }}">Directory</a></li>
                    <li><a href="{{ url('/news-events') }}">News & Events</a></li>
                    <li><a href="{{ url('/contact') }}">Contact</a></li>
                </ul>
            </nav>
            <div class="search-login">
                <div class="search-container">
                    <input type="text" class="search-bar" placeholder="Search...">
                    <img src="{{ asset('Images/searchicon-removebg-preview.png') }}" class="search-icon">
                </div>
                <button>Login</button>
                <button>Sign Up</button>
            </div>
        </header>

        <!-- Hero Section -->
        <section class="about-hero">
            <div class="hero-text">
                <div class="hero-content">
                    <h1>
                        <span class="empower">EMPOWERING</span>
                        <span class="main-text">SUSTAINABLE BLUE ECONOMY</span><br>
                        <span class="main-text">IN THE PHILIPPINES</span>
                    </h1>
                    <p>Connecting businesses, communities, and policymakers for a thriving ocean future</p>
                    <button id="signup-btn">Sign Up Now</button>

                </div>
            </div>
        </section>

        <!-- ABOUT US SECTION -->
        <div class="about-wrapper">
            <!-- Video Background -->
            <div class="about-video">
                <video autoplay muted loop playsinline>
                    <source src="{{ asset('Video/bg1.mp4') }}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
            <div class="about-row left">
                <div class="about-card">
                    <div class="about-circle">
                        <img src="{{ asset('Images/target-removebg-preview.png') }}" alt="">
                    </div>
                    <h3>Mission</h3>
                    <p>Our mission is to be known as Africa’s most dependable digital platforms provider.</p>
                </div>
                <p class="side-text">Every initiative is guided by responsible ocean stewardship and sustainable growth for coastal communities.</p>

            </div>


            <div class="about-row right">
                <div class="about-card">
                    <div class="about-circle">
                        <img src="{{ asset('Images/vission-removebg-preview.png') }}" alt="">
                    </div>
                    <h3>Vision</h3>
                    <p>We create innovative and extraordinary digital solutions that enhance the business experience.
                    </p>
                </div>
                <p class="side-text">We strive for a resilient and innovative blue economy that balances environmental health and economic opportunity.</p>

            </div>

            <div class="about-row left">
                <div class="about-card">
                    <div class="about-circle">
                        <img src="{{ asset('Images/core-removebg-preview.png') }}" alt="">
                    </div>
                    <h3>Core Values</h3>
                    <p>We identify gaps, create reliable solutions, and deliver results with integrity and excellence.
                    </p>
                </div>
                <p class="side-text">Integrity, collaboration, and innovation are at the heart of our efforts to protect marine resources and empower communities.</p>

            </div>

        </div>

        <!-- Features Section -->
        <section class="features">
            <div class="features-image"></div>
            <div class="features-content">
                <div class="feature-box">
                    <h3>Innovation</h3>
                    <p>We provide innovative solutions to bridge gaps in business and sustainability.</p>
                </div>
                <div class="feature-box">
                    <h3>Collaboration</h3>
                    <p>Connecting stakeholders, experts, and communities for sustainable impact.</p>
                </div>
                <div class="feature-box">
                    <h3>Support</h3>
                    <p>We guide businesses with reliable platforms and expert advice.</p>
                </div>
            </div>
        </section>

        <!-- Banner -->
        <section class="news-banner">
            <h2>Latest News & Events</h2>
            <p>Stay updated on our projects, initiatives, and marine sustainability efforts.</p>
        </section>

        <!-- Optional Filter -->
        <div class="filter-news">
            <label for="category">Filter by: </label>
            <select id="category">
                <option value="all">All</option>
                <option value="sustainability">Sustainability</option>
                <option value="community">Community</option>
                <option value="innovation">Innovation</option>
            </select>
        </div>

        <!-- Cards Section -->
        <section class="news-container">
            <div class="news-card">
                <img src="Images/newspic1.jpeg" alt="Blue Economy Summit 2025">
                <div class="news-content">
                    <span class="category">Sustainability</span>
                    <span class="date">2025-03-12</span>
                    <h3>Blue Economy Summit 2025</h3>
                    <p>A gathering of leaders and innovators to discuss sustainable ocean development.</p>
                    <a
                        href="https://unsdg.un.org/latest/stories/one-ocean-finance-un-partners-join-forces-unlock-billions-marine-sectors">Read
                        More →</a>
                </div>
            </div>

            <div class="news-card">
                <img src="Images/newspic2.jpg" alt="Coastal Community Training">
                <div class="news-content">
                    <span class="category">Community</span>
                    <span class="date">2025-01-20</span>
                    <h3>Coastal Community Training</h3>
                    <p>Empowering local communities with digital tools and sustainable practices.</p>
                    <a
                        href="https://www.fao.org/africa/news-stories/news-detail/namibia-champions-climate-smart-innovations-in-small-scale-fisheries/en">Read
                        More →</a>
                </div>
            </div>

            <div class="news-card">
                <img src="Images/newspic3.jpg" alt="Marine Innovation Expo">
                <div class="news-content">
                    <span class="category">Innovation</span>
                    <span class="date">2025-02-10</span>
                    <h3>Marine Innovation Expo</h3>
                    <p>Showcasing new marine technologies and solutions for ocean conservation.</p>
                    <a href="https://www.jouav.com/news/marine-economy-expo-2025.htmls">Read More →</a>
                </div>
            </div>
        </section>

        <section class="contact">
            <h2>Contact Us</h2>
            <div class="contact-container">
                <div class="contact-info">
                    <p><strong>Address:</strong> 123 Sustainable St, Manila, Philippines</p>
                    <p><strong>Email:</strong> info@blueeconomy.ph</p>
                    <p><strong>Phone:</strong> +63 912 345 6789</p>
                </div>
                <form class="contact-form" action="#" method="POST">
                    <input type="text" name="name" placeholder="Your Name" required>
                    <input type="email" name="email" placeholder="Your Email" required>
                    <textarea name="message" placeholder="Your Message" required></textarea>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </section>



        <!-- Footer -->
        <footer>
            <div class="footer-container">
                <p>&copy; 2025 Sustainable Blue Economy Network. All Rights Reserved.</p>
                <div class="social-links">
                    <a href="#"><img src="{{ asset('Images/facebook-icon.png') }}" alt="Facebook"></a>
                    <a href="#"><img src="{{ asset('Images/twitter-icon.png') }}" alt="Twitter"></a>
                    <a href="#"><img src="{{ asset('Images/linkedin-icon.png') }}" alt="LinkedIn"></a>
                </div>
            </div>
        </footer>
        <script src="{{ asset('JS/function.js') }}"></script>

    </body>

    </html>

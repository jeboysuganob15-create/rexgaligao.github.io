<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home | My Laravel Website</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f5f7fa;
            margin: 0;
            padding: 0;
        }

        header {
            background: #4f46e5;
            padding: 15px;
            color: white;
            font-size: 20px;
            text-align: center;
        }

        .container {
            max-width: 900px;
            margin: 40px auto;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 0 15px rgba(0,0,0,0.1);
        }

        h1 {
            color: #333;
        }

        p {
            color: #555;
            line-height: 1.6;
        }

        .btn {
            display: inline-block;
            margin-top: 20px;
            padding: 12px 18px;
            background: #4f46e5;
            color: white;
            border-radius: 5px;
            text-decoration: none;
            transition: 0.3s;
        }

        .btn:hover {
            background: #3730a3;
        }
    </style>
</head>

<body>

    <header>
        My Laravel Website
    </header>

    <div class="container">
        <h1>Welcome to the Home Page</h1>
        <p>
            This is a simple home page created using Laravel.  
            Even though this file is <strong>.blade.php</strong>, the content is 100% HTML.
        </p>

        <p>
            You can edit this page anytime and add more sections, images, buttons, or links.
        </p>

        <a href="#" class="btn">Learn More</a>
    </div>

</body>
</html>
yes
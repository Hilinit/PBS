CREATE DATABASE projectDB;
USE projectDB;

DROP TABLE IF EXISTS Cards;
DROP TABLE IF EXISTS Transactions;
DROP TABLE IF EXISTS Categories;
DROP TABLE IF EXISTS Users;
USE projectDB;


CREATE TABLE Users (
    Id           INT PRIMARY KEY IDENTITY(1,1),
    firstName     NVARCHAR(100) NOT NULL,
    lastName     NVARCHAR(100) NOT NULL,
    Email        NVARCHAR(100) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    Profession NVARCHAR(100) DEFAULT '',
    Avatar     NVARCHAR(500) DEFAULT 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGdFHJ8lhmoEK2qzt6XVOkioUmHHchlZSXEw&s',
    CreatedAt    DATETIME  DEFAULT GETDATE()
);

CREATE TABLE Categories (
    Id   INT           PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Type NVARCHAR(100)  NOT NULL
);


CREATE TABLE Transactions (
    Id          INT  PRIMARY KEY IDENTITY(1,1),
    UserId      INT  NOT NULL FOREIGN KEY REFERENCES Users(Id)      ON DELETE CASCADE,
    CategoryId  INT  NOT NULL FOREIGN KEY REFERENCES Categories(Id) ON DELETE NO ACTION,
    Amount      DECIMAL(10,2) NOT NULL,
    Type        NVARCHAR(100) NOT NULL,
    Description NVARCHAR(255) DEFAULT '',
    Date        DATETIME  DEFAULT GETDATE()
);

CREATE TABLE Cards (
    Id         INT PRIMARY KEY IDENTITY(1,1),
    UserId     INT NOT NULL FOREIGN KEY REFERENCES Users(Id) ON DELETE CASCADE,
    CardNumber NVARCHAR(100) NOT NULL,
    CardHolder NVARCHAR(100) NOT NULL,
    ExpiryDate NVARCHAR(100) NOT NULL,
    BankName   NVARCHAR(100) DEFAULT '',
    Color      NVARCHAR(100) DEFAULT 'from-green-400 to-emerald-600'
);


INSERT INTO Categories (Name, Type) VALUES
    ('Food',          'expense'),
    ('Shopping',      'expense'),
    ('Entertainment', 'expense'),
    ('Travel',        'expense'),
    ('Health',        'expense'),
    ('Transport',     'expense'),
    ('Rent',          'expense'),
    ('Other Expence', 'expense'),
    ('Salary',        'income'),
    ('Freelance',     'income'),
    ('Other Income',  'income');

SELECT * FROM Categories;
SELECT * FROM Users;
SELECT * FROM Cards;


--SELECT * FROM INFORMATION_SCHEMA.TABLES;
SELECT name FROM sys.tables;
UPDATE Categories SET Type = 'expense' WHERE LOWER(Type) = 'expense';

 

SELECT * FROM Categories;
SELECT Id, Name, Type FROM Categories;
SELECT * FROM Transactions;

delete from users where Id=2;
--sp_help Users


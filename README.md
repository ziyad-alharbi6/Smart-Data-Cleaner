# Smart Data Cleaner

A web application that detects and corrects common data quality problems in Excel files.

## Online demo

[Open Smart Data Cleaner](https://ziyad-alharbi6.github.io/Smart-Data-Cleaner/)

GitHub Pages provides Excel analysis, cleaning, downloading and English/Arabic language switching. It does not run the ASP.NET backend.

## Full application

The complete ASP.NET Core MVC and SQLite project is in [Assignment3-ASP.NET/SmartDataCleaner](Assignment3-ASP.NET/SmartDataCleaner/). It includes accounts, sessions, cookies, CRUD and saved cleaning history.

Run it with the .NET 10 SDK:

```sh
cd Assignment3-ASP.NET/SmartDataCleaner
dotnet run --launch-profile https
```

Open the local HTTPS address displayed in the terminal. Excel processing uses the SheetJS CDN.

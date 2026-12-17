namespace SmartDataCleaner.Models;

public record CleaningRecord(int Id, string FileName, string Notes, string CreatedAt, int? IssuesFixed);

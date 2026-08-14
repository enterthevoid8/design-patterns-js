/**
 * TEMPLATE METHOD
 * ---------------
 * Real-world use case: exporting the same tabular report data as CSV,
 * JSON, or HTML. Every export shares an identical skeleton - build a
 * header, format the data, build a footer - and only the "format the
 * data" step actually differs between formats. Re-implementing the whole
 * skeleton per format would duplicate the header/footer logic three times
 * (and any bug fix there would need to be applied three times too).
 */

class ReportGenerator {
  /** The template method: fixed skeleton, calls out to one overridable step. */
  generate(data) {
    const header = this.buildHeader();
    const body = this.formatData(data); // <- the one step subclasses vary
    const footer = this.buildFooter();
    return `${header}\n${body}\n${footer}`;
  }

  buildHeader() {
    return `--- Report generated ${new Date().toLocaleDateString()} ---`;
  }

  buildFooter() {
    return '--- End of report ---';
  }

  /** The "hook": subclasses must override this. */
  formatData(data) {
    throw new Error('formatData() must be implemented by a subclass');
  }
}

class CSVReportGenerator extends ReportGenerator {
  formatData(data) {
    const header = Object.keys(data[0]).join(',');
    const rows = data.map((row) => Object.values(row).join(','));
    return [header, ...rows].join('\n');
  }
}

class JSONReportGenerator extends ReportGenerator {
  formatData(data) {
    return JSON.stringify(data, null, 2);
  }
}

class HTMLReportGenerator extends ReportGenerator {
  formatData(data) {
    const rows = data
      .map((row) => `  <tr>${Object.values(row).map((v) => `<td>${v}</td>`).join('')}</tr>`)
      .join('\n');
    return `<table>\n${rows}\n</table>`;
  }
}

export { ReportGenerator, CSVReportGenerator, JSONReportGenerator, HTMLReportGenerator };

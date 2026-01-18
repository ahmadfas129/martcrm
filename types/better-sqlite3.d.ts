declare module 'better-sqlite3' {
  export default class Database {
    constructor(path: string);
    prepare(sql: string): any;
    pragma(pragma: string): any;
    exec(sql: string): void;
  }
}

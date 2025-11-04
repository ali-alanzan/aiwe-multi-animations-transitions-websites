<?php
class DB {

  protected static $con;

  private function __construct() {

    try {
      self::$con = new PDO('mysql:host=localhost;dbname=alialanz_defali;charset=utf8','root','');
      self::$con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
      self::$con->setAttribute(PDO::ATTR_PERSISTENT,false);
    } catch (PDOException $e) {
      echo "Could not connect to datebase.";
      exit;
    }

  }

  public static function getConnection() {

    if(!self::$con) {
      new DB();
    }

    return self::$con;

  }

}
?>

-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `mydb` DEFAULT CHARACTER SET utf8 ;
USE `mydb` ;

-- -----------------------------------------------------
-- Table `mydb`.`usuarios`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`usuarios` ;

CREATE TABLE IF NOT EXISTS `mydb`.`usuarios` (
  `idusuarios` INT NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `email` VARCHAR(45) NOT NULL,
  `senha` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`idusuarios`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`tutores(donos)`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`tutores(donos)` ;

CREATE TABLE IF NOT EXISTS `mydb`.`tutores(donos)` (
  `idtutores(donos)` INT NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `email` VARCHAR(45) NOT NULL,
  `cpf` VARCHAR(11) NOT NULL,
  `telefone` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`idtutores(donos)`),
  UNIQUE INDEX `cpf_UNIQUE` (`cpf` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`pacientes(animais)`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`pacientes(animais)` ;

CREATE TABLE IF NOT EXISTS `mydb`.`pacientes(animais)` (
  `idpacientes(animais)` INT NOT NULL AUTO_INCREMENT,
  `tutores(donos)_idtutores(donos)` INT NOT NULL,
  `data_ent` DATE NOT NULL,
  `data_saida` DATE NOT NULL,
  `nome` VARCHAR(45) NOT NULL,
  `idade` INT NOT NULL,
  PRIMARY KEY (`idpacientes(animais)`, `tutores(donos)_idtutores(donos)`),
  INDEX `fk_pacientes(animais)_tutores(donos)_idx` (`tutores(donos)_idtutores(donos)` ASC) VISIBLE,
  CONSTRAINT `fk_pacientes(animais)_tutores(donos)`
    FOREIGN KEY (`tutores(donos)_idtutores(donos)`)
    REFERENCES `mydb`.`tutores(donos)` (`idtutores(donos)`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`prontuario`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`prontuario` ;

CREATE TABLE IF NOT EXISTS `mydb`.`prontuario` (
  `idprontuario` INT NOT NULL AUTO_INCREMENT,
  `descricao` VARCHAR(1000) NOT NULL,
  `data` DATE NOT NULL,
  `pacientes(animais)_idpacientes(animais)` INT NOT NULL,
  `pacientes(animais)_tutores(donos)_idtutores(donos)` INT NOT NULL,
  `usuarios_idusuarios` INT NOT NULL,
  PRIMARY KEY (`idprontuario`, `pacientes(animais)_idpacientes(animais)`, `pacientes(animais)_tutores(donos)_idtutores(donos)`, `usuarios_idusuarios`),
  INDEX `fk_prontuario_pacientes(animais)1_idx` (`pacientes(animais)_idpacientes(animais)` ASC, `pacientes(animais)_tutores(donos)_idtutores(donos)` ASC) VISIBLE,
  INDEX `fk_prontuario_usuarios1_idx` (`usuarios_idusuarios` ASC) VISIBLE,
  CONSTRAINT `fk_prontuario_pacientes(animais)1`
    FOREIGN KEY (`pacientes(animais)_idpacientes(animais)` , `pacientes(animais)_tutores(donos)_idtutores(donos)`)
    REFERENCES `mydb`.`pacientes(animais)` (`idpacientes(animais)` , `tutores(donos)_idtutores(donos)`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_prontuario_usuarios1`
    FOREIGN KEY (`usuarios_idusuarios`)
    REFERENCES `mydb`.`usuarios` (`idusuarios`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `mydb`.`agendamento_vacinação`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `mydb`.`agendamento_vacinação` ;

CREATE TABLE IF NOT EXISTS `mydb`.`agendamento_vacinação` (
  `idagendamento_vacinação` INT NOT NULL AUTO_INCREMENT,
  `procedimento` VARCHAR(45) NOT NULL,
  `valor` VARCHAR(45) NOT NULL,
  `pacientes(animais)_idpacientes(animais)` INT NOT NULL,
  `pacientes(animais)_tutores(donos)_idtutores(donos)` INT NOT NULL,
  PRIMARY KEY (`idagendamento_vacinação`, `pacientes(animais)_idpacientes(animais)`, `pacientes(animais)_tutores(donos)_idtutores(donos)`),
  INDEX `fk_agendamento_vacinação_pacientes(animais)1_idx` (`pacientes(animais)_idpacientes(animais)` ASC, `pacientes(animais)_tutores(donos)_idtutores(donos)` ASC) VISIBLE,
  CONSTRAINT `fk_agendamento_vacinação_pacientes(animais)1`
    FOREIGN KEY (`pacientes(animais)_idpacientes(animais)` , `pacientes(animais)_tutores(donos)_idtutores(donos)`)
    REFERENCES `mydb`.`pacientes(animais)` (`idpacientes(animais)` , `tutores(donos)_idtutores(donos)`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

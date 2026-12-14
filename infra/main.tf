provider "aws" {
  region = "eu-west-1"
}

resource "aws_db_instance" "orders" {
  identifier     = "orders"
  engine         = "postgres"
  instance_class = "db.t4g.micro"
}

resource "aws_secretsmanager_secret" "database_password" {
  name = "orders/database-password"
}

resource "aws_ecs_service" "api" {
  name       = "orders-api"
  depends_on = [aws_db_instance.orders, aws_secretsmanager_secret.database_password]
}

module "network" {
  source = "./modules/network"
}

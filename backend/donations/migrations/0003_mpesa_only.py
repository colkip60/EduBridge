from django.db import migrations, models

class Migration(migrations.Migration):
    dependencies = [("donations", "0002_roles_applications_payments")]
    operations = [
        migrations.AlterField(
            model_name="payment",
            name="method",
            field=models.CharField(choices=[("mpesa", "M-Pesa")], max_length=12),
        ),
        migrations.AddField(
            model_name="payment",
            name="provider_receipt",
            field=models.CharField(blank=True, db_index=True, max_length=40),
        ),
    ]

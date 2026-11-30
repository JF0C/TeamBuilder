namespace TeamBuilder.Api.Extensions;

public static class CorsExtensions
{
    private const string DevelopmentCorsPolicy = "developmentPolicy";
    private const string ProductionCorsPolicy = "productionPolicy";
    public static IServiceCollection AddCorsPolicies(this IServiceCollection services)
    {
        services.AddCors(options => {
            options.AddPolicy(name: DevelopmentCorsPolicy,
                policy =>
                {
                    // the dev UI may be opened via localhost, 127.0.0.1 or any LAN address
                    policy.SetIsOriginAllowed(_ => true)
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials();
                }
            );
            options.AddPolicy(name: ProductionCorsPolicy,
                policy =>
                {
                    policy.WithOrigins("https://teambuilder.c11g.net")
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials();
                }
            );
        });
        return services;
    }

    public static void ActivateCorsPolicy(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
        {
            app.UseCors(DevelopmentCorsPolicy);
        }
        else
        {
            app.UseCors(ProductionCorsPolicy);
        }
    }
}